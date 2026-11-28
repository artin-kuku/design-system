import Link from "next/link";
import { hostOf, kindLabel, money, stanceLabel, statusLabel } from "@/lib/format";
import type { DocLink, Listing, Tallies } from "@/lib/types";

const NOTES: Record<string, string> = {
  preview: "This preview can look. It can’t change the live board.",
  signin: "Sign in to change the board.",
  url: "That link needs to be a normal web address.",
  empty: "Write the note before sending it.",
  rent: "Rent should be the monthly dollars, like 8862.",
  address: "Start with the street address.",
  full: "This door already has a full set of links.",
  status: "That status isn’t one we use.",
  missing: "That door isn’t on the board.",
  board: "The board could not open. Reload and try again.",
};

export function Problem({ message }: { message: string }) {
  return (
    <main className="wrap">
      <p className="eyebrow">Second counter</p>
      <h1 className="page-title">The board could not open.</h1>
      <p className="notice">{message}</p>
    </main>
  );
}

export function Notice({ code }: { code: string }) {
  const message = NOTES[code];
  if (!message) return null;
  return <p className="notice">{message}</p>;
}

export function safeUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    if (parsed.username || parsed.password) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function leadDocs(links: DocLink[]): DocLink[] {
  const safe = links.filter((link) => safeUrl(link.url));
  const picked: DocLink[] = [];
  for (const kind of ["listing", "flyer", "map"]) {
    const hit = safe.find((link) => link.kind === kind);
    if (hit) picked.push(hit);
  }
  for (const link of safe) {
    if (picked.length >= 3) break;
    if (!picked.includes(link) && link.kind !== "email") picked.push(link);
  }
  return picked.slice(0, 3);
}

export function DocChips({ links }: { links: DocLink[] }) {
  const docs = leadDocs(links);
  if (docs.length === 0) return null;
  return (
    <div className="chips">
      {docs.map((link) => (
        <a key={link.id} className="chip" href={safeUrl(link.url) ?? undefined} target="_blank" rel="noreferrer noopener">
          {kindLabel(link.kind)}
        </a>
      ))}
    </div>
  );
}

export function DocStack({ links }: { links: DocLink[] }) {
  const docs = links.filter((link) => safeUrl(link.url));
  if (docs.length === 0) {
    return <p className="note">No listing page or flyer is saved on this door yet. Add the link when you have it.</p>;
  }
  return (
    <div className="docs">
      {docs.map((link) => (
        <a key={link.id} className="doc" href={safeUrl(link.url) ?? undefined} target="_blank" rel="noreferrer noopener">
          <span className="kind">{kindLabel(link.kind)}</span>
          <strong>{link.label}</strong>
          <span className="host">{hostOf(link.url)}</span>
        </a>
      ))}
    </div>
  );
}

export function SiteCard({
  listing,
  links,
  tallies,
  stamped = false,
}: {
  listing: Listing;
  links: DocLink[];
  tallies?: Tallies[string];
  stamped?: boolean;
}) {
  const rent = listing.rent_label || (listing.rent_monthly ? `${money(listing.rent_monthly)} / mo` : "Rent unconfirmed");
  const outside = listing.geography.toLowerCase().includes("outside");
  return (
    <article className={stamped ? "card stamp" : "card"}>
      <div className="card-top">
        <span className={`pill ${listing.status}`}>{statusLabel(listing.status)}</span>
        {listing.rank ? <span className="rank">{listing.rank}</span> : null}
      </div>
      <p className="eyebrow">{listing.neighborhood || listing.city || "Los Angeles"}</p>
      <Link className="address" href={`/sites/${listing.id}`}>
        {listing.address}
      </Link>
      {listing.unit ? <p className="unit">{listing.unit}</p> : null}
      <p className="rent">{rent}</p>
      {listing.sqft ? <p className="sqft">{listing.sqft}</p> : null}
      {listing.headline ? <p className="line">{listing.headline}</p> : null}
      {!listing.headline && listing.summary ? <p className="line">{listing.summary.slice(0, 140)}</p> : null}
      {outside ? <p className="meta">Outside the search area</p> : null}
      <DocChips links={links} />
      {tallies && tallies.pursue + tallies.maybe + tallies.pass > 0 ? (
        <p className="tally">
          {tallies.pursue} pursue · {tallies.maybe} maybe · {tallies.pass} pass
        </p>
      ) : null}
    </article>
  );
}

export function TallyLine({ tallies }: { tallies?: { pursue: number; maybe: number; pass: number } }) {
  if (!tallies || tallies.pursue + tallies.maybe + tallies.pass === 0) return null;
  return (
    <p className="tally">
      {tallies.pursue} {stanceLabel("pursue").toLowerCase()} · {tallies.maybe} maybe · {tallies.pass} pass
    </p>
  );
}
