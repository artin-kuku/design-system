import "server-only";

import { viewer } from "./auth";
import { sql } from "./db";
import { boardProblem, ensureSeed } from "./seed";
import type { ActivityItem, Broker, CheckItem, Comment, DocLink, Listing, Tallies, Vote } from "./types";

function text(value: unknown): string {
  return value == null ? "" : String(value);
}

function listingFrom(row: Record<string, unknown>): Listing {
  return {
    id: text(row.id),
    property_id: text(row.property_id),
    address: text(row.address),
    unit: text(row.unit),
    city: text(row.city),
    neighborhood: text(row.neighborhood),
    zip: text(row.zip),
    tier: text(row.tier),
    status: text(row.status),
    rank: row.rank == null || row.rank === "" ? null : Number(row.rank),
    headline: text(row.headline),
    summary: text(row.summary),
    watchouts: text(row.watchouts),
    sqft: text(row.sqft),
    rent_monthly: row.rent_monthly == null || row.rent_monthly === "" ? null : Number(row.rent_monthly),
    rent_label: text(row.rent_label),
    rent_note: text(row.rent_note),
    rent_all_in: row.rent_all_in === true || row.rent_all_in === "t" || row.rent_all_in === "true",
    prior_use: text(row.prior_use),
    evidence_stage: text(row.evidence_stage),
    geography: text(row.geography),
    next_action: text(row.next_action),
    updated_at: row.updated_at instanceof Date ? row.updated_at.toISOString() : text(row.updated_at),
  };
}

async function ready() {
  const who = await viewer();
  if (!who) return null;
  await ensureSeed();
  if (boardProblem()) return null;
  return who;
}

export async function counts(): Promise<{ board: number; archive: number } | null> {
  if (!(await ready())) return null;
  const rows = await sql<{ tier: string; n: number }>(
    "select tier, count(*)::int as n from listings group by tier",
  );
  const out = { board: 0, archive: 0 };
  for (const row of rows) {
    if (row.tier === "board") out.board = Number(row.n);
    if (row.tier === "archive") out.archive = Number(row.n);
  }
  return out;
}

export async function neighborhoods(tier: "board" | "archive"): Promise<string[]> {
  if (!(await ready())) return [];
  const rows = await sql<{ neighborhood: string }>(
    `select neighborhood from listings
     where tier = $1 and neighborhood <> ''
     group by neighborhood
     order by count(*) desc, neighborhood
     limit 16`,
    [tier],
  );
  return rows.map((row) => row.neighborhood);
}

export async function searchListings(opts: {
  tier: "board" | "archive";
  status?: string;
  excludePass?: boolean;
  neighborhood?: string;
  rentMax?: number | null;
  q?: string;
  limit: number;
  offset: number;
}): Promise<{ rows: Listing[]; total: number }> {
  if (!(await ready())) return { rows: [], total: 0 };
  const where = ["tier = $1"];
  const params: unknown[] = [opts.tier];
  if (opts.status) {
    params.push(opts.status);
    where.push(`status = $${params.length}`);
  } else if (opts.excludePass) {
    where.push("status <> 'pass'");
  }
  if (opts.neighborhood) {
    params.push(opts.neighborhood);
    where.push(`neighborhood = $${params.length}`);
  }
  if (opts.rentMax) {
    params.push(opts.rentMax);
    where.push(`(rent_monthly is null or rent_monthly <= $${params.length})`);
  }
  if (opts.q) {
    params.push(`%${opts.q}%`);
    where.push(
      `(address ilike $${params.length} or unit ilike $${params.length} or neighborhood ilike $${params.length} or headline ilike $${params.length} or summary ilike $${params.length} or zip ilike $${params.length} or prior_use ilike $${params.length})`,
    );
  }
  const clause = where.join(" and ");
  const totalRows = await sql<{ n: number }>(`select count(*)::int as n from listings where ${clause}`, params);
  const order =
    opts.tier === "board"
      ? "case status when 'replied' then 0 when 'sent' then 1 when 'watch' then 2 when 'new' then 3 when 'hold' then 4 when 'pass' then 5 else 6 end, rank nulls last, address"
      : "address";
  const limit = Math.min(Math.max(opts.limit, 1), 60);
  const offset = Math.min(Math.max(opts.offset, 0), 5000);
  params.push(limit, offset);
  const rows = await sql<Record<string, unknown>>(
    `select * from listings where ${clause} order by ${order} limit $${params.length - 1} offset $${params.length}`,
    params,
  );
  return { rows: rows.map(listingFrom), total: Number(totalRows[0]?.n ?? 0) };
}

export async function linksFor(ids: string[]): Promise<DocLink[]> {
  if (!(await ready()) || ids.length === 0) return [];
  const slots = ids.map((_, index) => `$${index + 1}`).join(",");
  const rows = await sql<Record<string, unknown>>(
    `select * from links where listing_id in (${slots}) order by sort, id`,
    ids,
  );
  return rows.map((row) => ({
    id: Number(row.id),
    listing_id: text(row.listing_id),
    kind: text(row.kind),
    label: text(row.label),
    url: text(row.url),
    sort: Number(row.sort ?? 0),
  }));
}

export async function tallies(ids: string[]): Promise<Tallies> {
  const out: Tallies = {};
  if (!(await ready()) || ids.length === 0) return out;
  const slots = ids.map((_, index) => `$${index + 1}`).join(",");
  const rows = await sql<{ listing_id: string; stance: string; n: number }>(
    `select listing_id, stance, count(*)::int as n from votes where listing_id in (${slots}) group by listing_id, stance`,
    ids,
  );
  for (const row of rows) {
    const bucket = out[row.listing_id] ?? { pursue: 0, maybe: 0, pass: 0 };
    if (row.stance === "pursue" || row.stance === "maybe" || row.stance === "pass") {
      bucket[row.stance] = Number(row.n);
    }
    out[row.listing_id] = bucket;
  }
  return out;
}

export async function recentActivity(limit = 8): Promise<ActivityItem[]> {
  if (!(await ready())) return [];
  const rows = await sql<Record<string, unknown>>(
    `select actor_name, body, listing_id, address, created_at, kind from (
       select c.author_name as actor_name, c.body, c.listing_id, l.address, c.created_at, 'note' as kind
       from comments c left join listings l on l.id = c.listing_id
       union all
       select a.actor_name, a.body, a.listing_id, l.address, a.created_at, 'log' as kind
       from activity a left join listings l on l.id = a.listing_id
     ) events
     order by created_at desc
     limit $1`,
    [Math.min(limit, 20)],
  );
  return rows.map((row) => ({
    actor_name: text(row.actor_name),
    body: text(row.body),
    listing_id: row.listing_id ? text(row.listing_id) : null,
    address: text(row.address),
    created_at: row.created_at instanceof Date ? row.created_at.toISOString() : text(row.created_at),
    kind: text(row.kind),
  }));
}

export async function getSite(id: string): Promise<{
  listing: Listing;
  links: DocLink[];
  checks: CheckItem[];
  broker: Broker | null;
  comments: Comment[];
  votes: Vote[];
} | null> {
  if (!(await ready())) return null;
  if (!/^[a-z0-9-]{1,96}$/.test(id)) return null;
  const rows = await sql<Record<string, unknown>>("select * from listings where id = $1", [id]);
  if (!rows[0]) return null;
  const [links, checks, brokers, comments, votes] = await Promise.all([
    sql<Record<string, unknown>>("select * from links where listing_id = $1 order by sort, id", [id]),
    sql<Record<string, unknown>>("select * from checks where listing_id = $1 order by sort, id", [id]),
    sql<Record<string, unknown>>("select * from brokers where listing_id = $1", [id]),
    sql<Record<string, unknown>>("select * from comments where listing_id = $1 order by created_at", [id]),
    sql<Record<string, unknown>>("select * from votes where listing_id = $1 order by updated_at", [id]),
  ]);
  const brokerRow = brokers[0];
  return {
    listing: listingFrom(rows[0]),
    links: links.map((row) => ({
      id: Number(row.id),
      listing_id: text(row.listing_id),
      kind: text(row.kind),
      label: text(row.label),
      url: text(row.url),
      sort: Number(row.sort ?? 0),
    })),
    checks: checks.map((row) => ({
      id: Number(row.id),
      listing_id: text(row.listing_id),
      label: text(row.label),
      state: text(row.state),
      detail: text(row.detail),
      sort: Number(row.sort ?? 0),
    })),
    broker: brokerRow
      ? {
          id: Number(brokerRow.id),
          listing_id: text(brokerRow.listing_id),
          name: text(brokerRow.name),
          firm: text(brokerRow.firm),
          email: text(brokerRow.email),
          phone: text(brokerRow.phone),
          state: text(brokerRow.state),
          sent_on: text(brokerRow.sent_on),
          question: text(brokerRow.question),
          thread_url: text(brokerRow.thread_url),
        }
      : null,
    comments: comments.map((row) => ({
      id: Number(row.id),
      listing_id: text(row.listing_id),
      author_name: text(row.author_name),
      author_sub: text(row.author_sub),
      body: text(row.body),
      created_at: row.created_at instanceof Date ? row.created_at.toISOString() : text(row.created_at),
    })),
    votes: votes.map((row) => ({
      listing_id: text(row.listing_id),
      author_sub: text(row.author_sub),
      author_name: text(row.author_name),
      stance: text(row.stance),
    })),
  };
}
