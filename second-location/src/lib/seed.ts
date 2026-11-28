import "server-only";

import seedData from "../../data/seed.json";
import { applySchema, transaction, type Query } from "./db";

type SeedLink = { kind: string; label: string; url: string };
type SeedBroker = {
  name: string;
  firm: string;
  email: string;
  phone: string;
  state: string;
  sent_on: string;
  question: string;
  thread_url: string;
};
type SeedCheck = { label: string; state: string; detail: string };
type SeedListing = {
  id: string;
  property_id: string;
  address: string;
  unit: string;
  city: string;
  neighborhood: string;
  zip: string;
  tier: string;
  status: string;
  rank: number | null;
  headline: string;
  summary: string;
  watchouts: string;
  sqft: string;
  rent_monthly: number | null;
  rent_label: string;
  rent_note: string;
  rent_all_in: boolean;
  prior_use: string;
  evidence_stage: string;
  geography: string;
  next_action: string;
  links: SeedLink[];
  broker: SeedBroker | null;
  checks: SeedCheck[];
};
type SeedFile = {
  listings: SeedListing[];
  log: { at: string; listing_id: string; body: string }[];
};

let pending: Promise<void> | undefined;
let problem = "";

export function boardProblem(): string {
  return problem;
}

export function safeMessage(error: unknown): string {
  const raw = error instanceof Error ? error.message : "The board could not open.";
  return raw.replace(/postgres(?:ql)?:\/\/\S+/gi, "database").slice(0, 280);
}

export function ensureSeed(): Promise<void> {
  if (!pending) {
    pending = runSeed().then(
      () => {
        problem = "";
      },
      (error: unknown) => {
        pending = undefined;
        problem = safeMessage(error);
      },
    );
  }
  return pending;
}

async function insertChunks(
  query: Query,
  table: string,
  columns: string[],
  rows: unknown[][],
): Promise<void> {
  const width = columns.length;
  const size = Math.max(1, Math.floor(400 / width));
  for (let offset = 0; offset < rows.length; offset += size) {
    const chunk = rows.slice(offset, offset + size);
    const params: unknown[] = [];
    const groups = chunk.map((row) => {
      const slots = row.map((value) => {
        params.push(value);
        return `$${params.length}`;
      });
      return `(${slots.join(",")})`;
    });
    await query(`insert into ${table} (${columns.join(",")}) values ${groups.join(",")}`, params);
  }
}

function nil(value: unknown): unknown {
  return value === undefined ? null : value;
}

async function runSeed(): Promise<void> {
  await applySchema();
  const seed = seedData as SeedFile;
  await transaction(async (query) => {
    if (process.env.DATABASE_URL?.trim()) {
      await query("select pg_advisory_xact_lock(7272742)");
    }
    const existing = await query<{ n: number | string }>("select count(*)::int as n from listings");
    if (Number(existing[0]?.n ?? 0) > 0) return;

    await insertChunks(
      query,
      "listings",
      [
        "id",
        "property_id",
        "address",
        "unit",
        "city",
        "neighborhood",
        "zip",
        "tier",
        "status",
        "rank",
        "headline",
        "summary",
        "watchouts",
        "sqft",
        "rent_monthly",
        "rent_label",
        "rent_note",
        "rent_all_in",
        "prior_use",
        "evidence_stage",
        "geography",
        "next_action",
      ],
      seed.listings.map((item) => [
        item.id,
        item.property_id || "",
        item.address,
        item.unit || "",
        item.city || "",
        item.neighborhood || "",
        item.zip || "",
        item.tier,
        item.status,
        nil(item.rank),
        item.headline || "",
        item.summary || "",
        item.watchouts || "",
        item.sqft || "",
        nil(item.rent_monthly),
        item.rent_label || "",
        item.rent_note || "",
        Boolean(item.rent_all_in),
        item.prior_use || "",
        item.evidence_stage || "",
        item.geography || "",
        item.next_action || "",
      ]),
    );

    const linkRows: unknown[][] = [];
    const checkRows: unknown[][] = [];
    const brokerRows: unknown[][] = [];
    for (const item of seed.listings) {
      item.links.forEach((doc, index) => {
        linkRows.push([item.id, doc.kind, doc.label, doc.url, index]);
      });
      item.checks.forEach((check, index) => {
        checkRows.push([item.id, check.label, check.state, check.detail, index]);
      });
      if (item.broker) {
        const broker = item.broker;
        brokerRows.push([
          item.id,
          broker.name,
          broker.firm || "",
          broker.email || "",
          broker.phone || "",
          broker.state || "",
          broker.sent_on || "",
          broker.question || "",
          broker.thread_url || "",
        ]);
      }
    }
    if (linkRows.length) {
      await insertChunks(query, "links", ["listing_id", "kind", "label", "url", "sort"], linkRows);
    }
    if (checkRows.length) {
      await insertChunks(query, "checks", ["listing_id", "label", "state", "detail", "sort"], checkRows);
    }
    if (brokerRows.length) {
      await insertChunks(
        query,
        "brokers",
        ["listing_id", "name", "firm", "email", "phone", "state", "sent_on", "question", "thread_url"],
        brokerRows,
      );
    }
    await insertChunks(
      query,
      "activity",
      ["listing_id", "actor_name", "body", "created_at"],
      seed.log.map((entry) => [entry.listing_id || null, "Search", entry.body, entry.at]),
    );
  });
}
