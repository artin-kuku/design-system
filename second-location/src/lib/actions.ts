"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { viewer } from "./auth";
import { sql } from "./db";
import {
  ARCHIVE_STATUSES,
  BOARD_STATUSES,
  CHECK_STATES,
  LINK_KINDS,
  STANCES,
  clip,
  httpUrl,
  slugify,
  statusLabel,
} from "./format";
import { boardProblem, ensureSeed } from "./seed";

function notice(path: string, code: string): never {
  const join = path.includes("?") ? "&" : "?";
  redirect(`${path}${join}notice=${code}`);
}

async function writer(path: string) {
  const who = await viewer();
  if (!who) notice(path, "signin");
  if (who.stage === "preview") notice(path, "preview");
  await ensureSeed();
  if (boardProblem()) notice(path, "board");
  return who;
}

function sitePath(id: string): string {
  return `/sites/${id}`;
}

export async function setStatus(formData: FormData) {
  const id = clip(String(formData.get("id") ?? ""), 96);
  if (!/^[a-z0-9-]{1,96}$/.test(id)) notice("/", "missing");
  const status = String(formData.get("status") ?? "");
  const allowed = new Set<string>([...BOARD_STATUSES, ...ARCHIVE_STATUSES]);
  if (!allowed.has(status)) notice(sitePath(id), "status");
  const who = await writer(sitePath(id));
  const rows = await sql("select tier from listings where id = $1", [id]);
  if (!rows[0]) notice("/", "missing");
  const tier = status === "pass" || BOARD_STATUSES.includes(status as (typeof BOARD_STATUSES)[number]) ? "board" : "archive";
  await sql("update listings set status = $1, tier = $2, updated_at = now() where id = $3", [status, tier, id]);
  await sql("insert into activity (listing_id, actor_name, body) values ($1, $2, $3)", [
    id,
    who.name,
    `Marked this door ${statusLabel(status).toLowerCase()}.`,
  ]);
  revalidatePath(sitePath(id));
  revalidatePath("/");
  revalidatePath("/pipeline");
}

export async function setCheck(formData: FormData) {
  const id = Number(formData.get("id"));
  const state = String(formData.get("state") ?? "");
  const listingId = clip(String(formData.get("listing") ?? ""), 96);
  if (!Number.isInteger(id) || id < 1 || !CHECK_STATES.includes(state as (typeof CHECK_STATES)[number])) {
    notice(sitePath(listingId || "x"), "status");
  }
  if (!/^[a-z0-9-]{1,96}$/.test(listingId)) notice("/", "missing");
  const who = await writer(sitePath(listingId));
  const rows = await sql<{ label: string }>(
    "update checks set state = $1 where id = $2 and listing_id = $3 returning label",
    [state, id, listingId],
  );
  if (rows[0]) {
    await sql("insert into activity (listing_id, actor_name, body) values ($1, $2, $3)", [
      listingId,
      who.name,
      `${rows[0].label}: ${state}.`,
    ]);
  }
  revalidatePath(sitePath(listingId));
}

export async function vote(formData: FormData) {
  const id = clip(String(formData.get("id") ?? ""), 96);
  const stance = String(formData.get("stance") ?? "");
  if (!/^[a-z0-9-]{1,96}$/.test(id)) notice("/", "missing");
  if (!STANCES.includes(stance as (typeof STANCES)[number])) notice(sitePath(id), "status");
  const who = await writer(sitePath(id));
  await sql(
    `insert into votes (listing_id, author_sub, author_name, stance)
     values ($1, $2, $3, $4)
     on conflict (listing_id, author_sub)
     do update set stance = excluded.stance, author_name = excluded.author_name, updated_at = now()`,
    [id, who.sub, who.name, stance],
  );
  revalidatePath(sitePath(id));
  revalidatePath("/");
}

export async function addComment(formData: FormData) {
  const id = clip(String(formData.get("id") ?? ""), 96);
  if (!/^[a-z0-9-]{1,96}$/.test(id)) notice("/", "missing");
  const body = clip(String(formData.get("body") ?? ""), 1200);
  if (body.length < 2) notice(sitePath(id), "empty");
  const who = await writer(sitePath(id));
  await sql("insert into comments (listing_id, author_name, author_sub, body) values ($1, $2, $3, $4)", [
    id,
    who.name,
    who.sub,
    body,
  ]);
  revalidatePath(sitePath(id));
  revalidatePath("/");
}

export async function deleteComment(formData: FormData) {
  const commentId = Number(formData.get("comment"));
  const id = clip(String(formData.get("id") ?? ""), 96);
  if (!/^[a-z0-9-]{1,96}$/.test(id) || !Number.isInteger(commentId)) notice("/", "missing");
  const who = await writer(sitePath(id));
  await sql("delete from comments where id = $1 and listing_id = $2 and author_sub = $3", [commentId, id, who.sub]);
  revalidatePath(sitePath(id));
  revalidatePath("/");
}

export async function addLink(formData: FormData) {
  const id = clip(String(formData.get("id") ?? ""), 96);
  if (!/^[a-z0-9-]{1,96}$/.test(id)) notice("/", "missing");
  const kind = String(formData.get("kind") ?? "other");
  const label = clip(String(formData.get("label") ?? ""), 120);
  const url = httpUrl(String(formData.get("url") ?? ""));
  if (!LINK_KINDS.includes(kind as (typeof LINK_KINDS)[number]) || label.length < 2 || !url) {
    notice(sitePath(id), "url");
  }
  const who = await writer(sitePath(id));
  const count = await sql<{ n: number }>("select count(*)::int as n from links where listing_id = $1", [id]);
  if (Number(count[0]?.n ?? 0) >= 24) notice(sitePath(id), "full");
  await sql("insert into links (listing_id, kind, label, url, sort) values ($1, $2, $3, $4, $5)", [
    id,
    kind,
    label,
    url,
    Number(count[0]?.n ?? 0),
  ]);
  await sql("insert into activity (listing_id, actor_name, body) values ($1, $2, $3)", [
    id,
    who.name,
    `Added ${label}.`,
  ]);
  revalidatePath(sitePath(id));
  revalidatePath("/");
}

export async function updateFacts(formData: FormData) {
  const id = clip(String(formData.get("id") ?? ""), 96);
  if (!/^[a-z0-9-]{1,96}$/.test(id)) notice("/", "missing");
  const who = await writer(sitePath(id));
  const rentRaw = clip(String(formData.get("rent_monthly") ?? ""), 10);
  let rent: number | null = null;
  if (rentRaw) {
    if (!/^\d{1,6}$/.test(rentRaw)) notice(sitePath(id), "rent");
    rent = Number(rentRaw);
    if (rent < 200 || rent > 200000) notice(sitePath(id), "rent");
  }
  await sql(
    `update listings set
       rent_monthly = $1,
       rent_label = $2,
       rent_note = $3,
       rent_all_in = $4,
       sqft = $5,
       prior_use = $6,
       headline = $7,
       next_action = $8,
       watchouts = $9,
       updated_at = now()
     where id = $10`,
    [
      rent,
      clip(String(formData.get("rent_label") ?? ""), 160),
      clip(String(formData.get("rent_note") ?? ""), 500),
      formData.get("rent_all_in") === "on",
      clip(String(formData.get("sqft") ?? ""), 80),
      clip(String(formData.get("prior_use") ?? ""), 160),
      clip(String(formData.get("headline") ?? ""), 160),
      clip(String(formData.get("next_action") ?? ""), 500),
      clip(String(formData.get("watchouts") ?? ""), 1200),
      id,
    ],
  );
  await sql("insert into activity (listing_id, actor_name, body) values ($1, $2, $3)", [
    id,
    who.name,
    "Updated the rent, the size, or the open question.",
  ]);
  revalidatePath(sitePath(id));
  revalidatePath("/");
}

export async function addListing(formData: FormData) {
  const who = await writer("/add");
  const address = clip(String(formData.get("address") ?? ""), 160);
  if (address.length < 4) notice("/add", "address");
  const summary = clip(String(formData.get("summary") ?? ""), 1200);
  const listingUrl = clip(String(formData.get("listing_url") ?? ""), 600);
  const flyerUrl = clip(String(formData.get("flyer_url") ?? ""), 600);
  const safeListing = listingUrl ? httpUrl(listingUrl) : "";
  const safeFlyer = flyerUrl ? httpUrl(flyerUrl) : "";
  if ((listingUrl && !safeListing) || (flyerUrl && !safeFlyer)) notice("/add", "url");
  const status = String(formData.get("status") ?? "new");
  if (!BOARD_STATUSES.includes(status as (typeof BOARD_STATUSES)[number])) notice("/add", "status");
  const rentRaw = clip(String(formData.get("rent_monthly") ?? ""), 10);
  let rent: number | null = null;
  if (rentRaw) {
    if (!/^\d{1,6}$/.test(rentRaw)) notice("/add", "rent");
    rent = Number(rentRaw);
    if (rent < 200 || rent > 200000) notice("/add", "rent");
  }
  let slug = slugify(address);
  const base = slug;
  let n = 2;
  while ((await sql("select 1 from listings where id = $1", [slug])).length > 0 && n < 50) {
    slug = `${base}-${n++}`.slice(0, 96);
  }
  await sql(
    `insert into listings (
       id, address, unit, city, neighborhood, zip, tier, status, headline, summary, watchouts,
       sqft, rent_monthly, rent_label, rent_note, prior_use, evidence_stage, geography, next_action
     ) values (
       $1,$2,$3,$4,$5,$6,'board',$7,$8,$9,$10,$11,$12,$13,$14,$15,'Added by the team','Los Angeles',$16
     )`,
    [
      slug,
      address,
      clip(String(formData.get("unit") ?? ""), 80),
      clip(String(formData.get("city") ?? ""), 80) || "Los Angeles",
      clip(String(formData.get("neighborhood") ?? ""), 80) || "Los Angeles",
      clip(String(formData.get("zip") ?? ""), 10),
      status,
      clip(String(formData.get("headline") ?? ""), 160),
      summary,
      clip(String(formData.get("watchouts") ?? ""), 1200),
      clip(String(formData.get("sqft") ?? ""), 80),
      rent,
      clip(String(formData.get("rent_label") ?? ""), 160),
      clip(String(formData.get("rent_note") ?? ""), 400),
      clip(String(formData.get("prior_use") ?? ""), 160),
      clip(String(formData.get("next_action") ?? ""), 400),
    ],
  );
  if (safeListing) {
    await sql("insert into links (listing_id, kind, label, url, sort) values ($1, 'listing', 'Listing page', $2, 0)", [
      slug,
      safeListing,
    ]);
  }
  if (safeFlyer) {
    await sql("insert into links (listing_id, kind, label, url, sort) values ($1, 'flyer', 'Flyer', $2, 1)", [
      slug,
      safeFlyer,
    ]);
  }
  const mapQuery = encodeURIComponent(`${address}, ${clip(String(formData.get("city") ?? ""), 80) || "Los Angeles"}`);
  await sql("insert into links (listing_id, kind, label, url, sort) values ($1, 'map', 'Open in Maps', $2, 2)", [
    slug,
    `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  ]);
  await sql("insert into activity (listing_id, actor_name, body) values ($1, $2, $3)", [
    slug,
    who.name,
    `Added ${address} to the board.`,
  ]);
  revalidatePath("/");
  revalidatePath("/pipeline");
  redirect(sitePath(slug));
}
