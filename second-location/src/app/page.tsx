import Link from "next/link";
import { Notice, Problem, SiteCard } from "@/components/ui";
import { viewer } from "@/lib/auth";
import { qs, when } from "@/lib/format";
import { counts, linksFor, neighborhoods, recentActivity, searchListings, tallies } from "@/lib/queries";
import { boardProblem, ensureSeed } from "@/lib/seed";
import type { DocLink, Listing } from "@/lib/types";

function one(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value ?? "").trim();
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const who = await viewer();
  if (!who) return null;
  await ensureSeed();
  if (boardProblem()) return <Problem message={boardProblem()} />;
  const sp = await searchParams;
  const view = one(sp.view);
  const archive = view === "archive";
  const passes = view === "passes";
  const q = one(sp.q).replace(/[%_]/g, "").slice(0, 80);
  const area = one(sp.area).slice(0, 80);
  const rent = one(sp.rent);
  const rentMax = rent === "6000" || rent === "9000" || rent === "11000" ? Number(rent) : null;
  const status = one(sp.status).slice(0, 32);
  const page = Math.max(1, Number(one(sp.page)) || 1);
  const allowedStatus = archive
    ? ["reviewed", "directory", "off_market", "logged", "unavailable"]
    : ["replied", "sent", "watch", "hold", "new", "pass"];
  const statusFilter = allowedStatus.includes(status) ? status : "";
  const filtered = Boolean(q || area || rentMax || statusFilter);
  const limit = archive ? 24 : 80;
  const result = await searchListings({
    tier: archive ? "archive" : "board",
    status: passes ? "pass" : statusFilter || undefined,
    excludePass: !archive && !passes && !statusFilter,
    neighborhood: area || undefined,
    rentMax,
    q: q || undefined,
    limit,
    offset: archive ? (page - 1) * limit : 0,
  });
  const [areas, totals, docs, votes, loop] = await Promise.all([
    neighborhoods(archive ? "archive" : "board"),
    counts(),
    linksFor(result.rows.map((row) => row.id)),
    tallies(result.rows.map((row) => row.id)),
    archive ? Promise.resolve([]) : recentActivity(6),
  ]);
  const byId = new Map<string, DocLink[]>();
  for (const doc of docs) {
    const list = byId.get(doc.listing_id) ?? [];
    list.push(doc);
    byId.set(doc.listing_id, list);
  }
  const base = {
    view: archive ? "archive" : passes ? "passes" : undefined,
    q: q || undefined,
    area: area || undefined,
    rent: rentMax ? String(rentMax) : undefined,
    status: statusFilter || undefined,
  };
  const finalists = result.rows.filter((row) => row.rank).sort((a, b) => (a.rank ?? 9) - (b.rank ?? 9));
  const live = result.rows.filter((row) => !row.rank && row.status !== "hold" && row.status !== "pass");
  const holds = result.rows.filter((row) => row.status === "hold");
  const showSections = !archive && !passes && !filtered;

  return (
    <main className="wrap">
      <section className="hero marked">
        <p className="eyebrow">Second counter · Los Angeles</p>
        <h1 className="display">
          Which <em>door</em>
        </h1>
        <p className="farsi" dir="rtl" lang="fa">
          بفرمایید
        </p>
        <p className="lede">
          Every place we’re looking at for the second counter. Open the listing, the flyer, and what’s still unanswered.
          Add a door when a new one shows up.
        </p>
        <div className="hero-actions">
          <Link className="cta" href="/sites/4963-w-sunset-blvd">
            Start with Sunset
          </Link>
          <Link className="ghost" href={qs({ view: "archive" })}>
            Search all {totals?.archive ?? "the"} screened
          </Link>
        </div>
        <img className="ornament" src="/brand/flower.png" alt="" />
        <p className="stats">
          {totals ? `${totals.board} on the board · ${totals.archive} more from the November 23 search` : "Loading the board"}
          {who.simulated ? "" : ` · ${who.name}`}
        </p>
      </section>

      <Notice code={one(sp.notice)} />

      <div className="filters">
        <form action="/" method="get">
          {archive ? <input type="hidden" name="view" value="archive" /> : null}
          {passes ? <input type="hidden" name="view" value="passes" /> : null}
          <input name="q" defaultValue={q} placeholder={archive ? "Search every screened place" : "Search the board"} aria-label="Search" />
          <button className="solid" type="submit">
            Show
          </button>
          <select name="area" defaultValue={area} aria-label="Neighborhood">
            <option value="">All neighborhoods</option>
            {areas.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <select name="rent" defaultValue={rentMax ? String(rentMax) : ""} aria-label="Rent">
            <option value="">Any rent</option>
            <option value="6000">Under $6,000</option>
            <option value="9000">Under $9,000</option>
            <option value="11000">Under $11,000</option>
          </select>
        </form>
        <div className="pills">
          <Link href={qs({ ...base, view: undefined, status: undefined })} aria-current={!archive && !passes && !statusFilter ? "page" : undefined}>
            On the board
          </Link>
          <Link href={qs({ ...base, view: undefined, status: "replied" })} aria-current={statusFilter === "replied" ? "page" : undefined}>
            Replied
          </Link>
          <Link href={qs({ ...base, view: undefined, status: "sent" })} aria-current={statusFilter === "sent" ? "page" : undefined}>
            Inquiry sent
          </Link>
          <Link href={qs({ ...base, view: undefined, status: "watch" })} aria-current={statusFilter === "watch" ? "page" : undefined}>
            Watching
          </Link>
          <Link href={qs({ ...base, view: undefined, status: "hold" })} aria-current={statusFilter === "hold" ? "page" : undefined}>
            On hold
          </Link>
          <Link href={qs({ view: "passes" })} aria-current={passes ? "page" : undefined}>
            Passed
          </Link>
          <Link href={qs({ view: "archive" })} aria-current={archive ? "page" : undefined}>
            All screened
          </Link>
        </div>
      </div>

      {archive ? (
        <section className="section">
          <h2>All screened places</h2>
          <p className="kicker">
            {result.total} places. Directory cards and off-market pages included. The listing link is on the card.
          </p>
          <div className="grid cards">
            {result.rows.map((listing) => (
              <SiteCard key={listing.id} listing={listing} links={byId.get(listing.id) ?? []} tallies={votes[listing.id]} />
            ))}
          </div>
          <Pager page={page} total={result.total} limit={limit} base={base} />
        </section>
      ) : null}

      {passes ? (
        <Section title="Already passed" rows={result.rows} byId={byId} votes={votes} note="Kept here so we don’t tour them again off an old photo." />
      ) : null}

      {showSections ? (
        <>
          <Section title="Start here" rows={finalists} byId={byId} votes={votes} stamped note="Three written inquiries. None of them is a lease yet." />
          <Section title="Still in play" rows={live} byId={byId} votes={votes} note="Waiting on a broker, a landlord, or a real listing." />
          <Section title="On hold" rows={holds} byId={byId} votes={votes} note="A reason to wait is already on the door. Open it before anyone drives over." />
        </>
      ) : null}

      {!archive && !passes && filtered ? (
        <Section title="Matches" rows={result.rows} byId={byId} votes={votes} note={`${result.total} on the board.`} />
      ) : null}

      {!archive && loop.length > 0 ? (
        <section className="section">
          <h2>The loop</h2>
          <p className="kicker">What changed, newest first. Times are Eastern.</p>
          <div className="stack">
            {loop.map((item, index) => (
              <article className="loop-item" key={`${item.created_at}-${index}`}>
                <p className="meta">
                  {item.actor_name} · {when(item.created_at)}
                  {item.listing_id && item.address ? (
                    <>
                      {" · "}
                      <Link href={`/sites/${item.listing_id}`}>{item.address}</Link>
                    </>
                  ) : null}
                </p>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}

function Section({
  title,
  note,
  rows,
  byId,
  votes,
  stamped = false,
}: {
  title: string;
  note?: string;
  rows: Listing[];
  byId: Map<string, DocLink[]>;
  votes: Record<string, { pursue: number; maybe: number; pass: number }>;
  stamped?: boolean;
}) {
  if (rows.length === 0) return null;
  const className = stamped ? "finalists" : "grid cards";
  return (
    <section className="section">
      <h2>{title}</h2>
      {note ? <p className="kicker">{note}</p> : null}
      <div className={className}>
        {rows.map((listing) => (
          <SiteCard
            key={listing.id}
            listing={listing}
            links={byId.get(listing.id) ?? []}
            tallies={votes[listing.id]}
            stamped={stamped || Boolean(listing.rank)}
          />
        ))}
      </div>
    </section>
  );
}

function Pager({
  page,
  total,
  limit,
  base,
}: {
  page: number;
  total: number;
  limit: number;
  base: Record<string, string | undefined>;
}) {
  const pages = Math.max(1, Math.ceil(total / limit));
  if (pages < 2) return null;
  return (
    <div className="pills" style={{ marginTop: 16 }}>
      {page > 1 ? <Link href={qs({ ...base, page: String(page - 1) })}>Previous</Link> : null}
      <span className="pill">
        {page} / {pages}
      </span>
      {page < pages ? <Link href={qs({ ...base, page: String(page + 1) })}>Next</Link> : null}
    </div>
  );
}
