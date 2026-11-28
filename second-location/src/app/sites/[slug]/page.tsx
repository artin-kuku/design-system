import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DocStack, Notice, Problem } from "@/components/ui";
import { addComment, addLink, deleteComment, setCheck, setStatus, updateFacts, vote } from "@/lib/actions";
import { viewer } from "@/lib/auth";
import {
  ARCHIVE_STATUSES,
  BOARD_STATUSES,
  CHECK_STATES,
  LINK_KINDS,
  STANCES,
  checkLabel,
  isEmail,
  kindLabel,
  money,
  ordersAtRent,
  statusLabel,
  stanceLabel,
  telHref,
  when,
} from "@/lib/format";
import { getSite } from "@/lib/queries";
import { boardProblem, ensureSeed } from "@/lib/seed";

function one(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value ?? "").trim();
}

const NEXT_CHECK: Record<string, (typeof CHECK_STATES)[number]> = {
  open: "clear",
  clear: "concern",
  concern: "blocked",
  blocked: "open",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const site = await getSite(slug);
  return { title: site ? site.listing.address : "Door" };
}

export default async function SitePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const who = await viewer();
  if (!who) return null;
  await ensureSeed();
  if (boardProblem()) return <Problem message={boardProblem()} />;
  const { slug } = await params;
  const sp = await searchParams;
  const site = await getSite(slug);
  if (!site) notFound();
  const { listing, links, checks, broker, comments, votes } = site;
  const mine = votes.find((item) => item.author_sub === who.sub);
  const rent = listing.rent_monthly;
  const hurdle = rent ? ordersAtRent(rent) : null;
  const orders = hurdle != null && Number.isFinite(hurdle) ? hurdle : null;
  const headroom = rent == null ? null : 11000 - rent;
  const statuses = listing.tier === "board" ? BOARD_STATUSES : (["new", "watch", "hold", "sent", "replied", "pass", ...ARCHIVE_STATUSES] as string[]);
  const thread = broker?.thread_url && broker.thread_url.startsWith("https://") ? broker.thread_url : "";
  const phone = broker?.phone ? telHref(broker.phone) : null;

  return (
    <main className="wrap detail">
      <Link className="back" href={listing.tier === "archive" ? "/?view=archive" : "/"}>
        All doors
      </Link>
      <Notice code={one(sp.notice)} />
      <p className="eyebrow">{listing.neighborhood || listing.city || "Los Angeles"}</p>
      <div className="card-top">
        <span className={`pill ${listing.status}`}>{statusLabel(listing.status)}</span>
        {listing.rank ? <span className="rank">{listing.rank}</span> : null}
      </div>
      <h1>{listing.address}</h1>
      {listing.unit ? <p className="unit">{listing.unit}</p> : null}
      <p className="rent-xl">{listing.rent_label || (rent ? `${money(rent)} / mo` : "Rent unconfirmed")}</p>
      {listing.rent_note ? <p className="note">{listing.rent_note}</p> : null}
      <p className="meta">
        {[listing.sqft, listing.prior_use && `Last use · ${listing.prior_use}`, listing.zip && listing.city && `${listing.city} ${listing.zip}`]
          .filter(Boolean)
          .join(" · ")}
      </p>

      <section className="section">
        <h2>Listing, flyer, and the rest</h2>
        <p className="kicker">{links.length === 0 ? "Nothing linked yet." : `${links.length} links saved on this door.`}</p>
        <DocStack links={links} />
      </section>

      {listing.headline || listing.summary ? (
        <section className="section prose">
          {listing.headline ? <h2>{listing.headline}</h2> : null}
          {listing.summary ? <p>{listing.summary}</p> : null}
        </section>
      ) : null}

      {listing.watchouts ? (
        <section className="section">
          <h2>What could rule it out</h2>
          <p className="prose">{listing.watchouts}</p>
        </section>
      ) : null}

      {orders != null && rent != null ? (
        <section className="hurdle">
          <p className="eyebrow" style={{ color: "var(--mustard)" }}>
            Illustrated hurdle
          </p>
          <strong>
            {orders} <span className="word">orders</span>
          </strong>
          <p>
            A day, if this rent were the whole occupancy bill and the net ticket stayed $24. The November brief puts the
            same test at 135 orders when rent is $10,000. Each $1,000 of rent moves it about an order and a half.
            {listing.rent_all_in
              ? " This number is marked all-in."
              : " This rent is not confirmed all-in, so the real hurdle is higher once pass-throughs land."}
            {headroom != null && headroom >= 0
              ? ` ${money(headroom)} under the $11,000 ceiling.`
              : headroom != null
                ? ` ${money(Math.abs(headroom))} over the $11,000 ceiling.`
                : ""}
          </p>
        </section>
      ) : (
        <p className="note">No monthly rent yet, so the order hurdle stays blank.</p>
      )}

      {listing.next_action ? (
        <section className="section">
          <h2>Next</h2>
          <p className="prose">{listing.next_action}</p>
        </section>
      ) : null}

      <section className="section">
        <h2>Where the four of us stand</h2>
        <div className="vote">
          {STANCES.map((stance) => (
            <form key={stance} action={vote}>
              <input type="hidden" name="id" value={listing.id} />
              <input type="hidden" name="stance" value={stance} />
              <button className="ghost" aria-pressed={mine?.stance === stance} type="submit">
                {stanceLabel(stance)}
              </button>
            </form>
          ))}
        </div>
        <p className="tally">
          {votes.filter((item) => item.stance === "pursue").length} pursue · {votes.filter((item) => item.stance === "maybe").length} maybe ·{" "}
          {votes.filter((item) => item.stance === "pass").length} pass
          {votes.length > 0 ? ` · ${votes.map((item) => `${item.author_name} ${stanceLabel(item.stance).toLowerCase()}`).join(", ")}` : ""}
        </p>
      </section>

      {checks.length > 0 ? (
        <section className="section">
          <h2>Due diligence</h2>
          <div className="stack">
            {checks.map((check) => {
              const next = NEXT_CHECK[check.state] ?? "clear";
              return (
                <article className="check" key={check.id}>
                  <div className="spread">
                    <strong>{check.label}</strong>
                    <span className={`pill ${check.state}`}>{checkLabel(check.state)}</span>
                  </div>
                  {check.detail ? <p>{check.detail}</p> : null}
                  <form action={setCheck}>
                    <input type="hidden" name="id" value={check.id} />
                    <input type="hidden" name="listing" value={listing.id} />
                    <input type="hidden" name="state" value={next} />
                    <button className="ghost" type="submit">
                      Mark {checkLabel(next).toLowerCase()}
                    </button>
                  </form>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}

      <section className="section">
        <h2>Broker</h2>
        {broker ? (
          <article className="panel">
            <p className="broker-name">{broker.name}</p>
            {broker.firm ? <p className="meta">{broker.firm}</p> : null}
            {broker.state ? <p>{broker.state}{broker.sent_on ? ` · ${broker.sent_on}` : ""}</p> : null}
            {broker.question ? <p>{broker.question}</p> : null}
            <div className="chips">
              {broker.email && isEmail(broker.email) ? (
                <a className="chip" href={`mailto:${broker.email}`}>
                  Email
                </a>
              ) : null}
              {phone ? (
                <a className="chip" href={phone}>
                  {broker.phone}
                </a>
              ) : broker.phone ? (
                <span className="chip">{broker.phone}</span>
              ) : null}
              {thread ? (
                <a className="chip" href={thread} target="_blank" rel="noreferrer noopener">
                  Artin’s Gmail thread
                </a>
              ) : null}
            </div>
          </article>
        ) : (
          <p className="note">No broker is saved on this door. Put the name in a note, and add their listing link below.</p>
        )}
      </section>

      <section className="section">
        <h2>Notes</h2>
        <div className="stack">
          {comments.length === 0 ? <p className="note">Nobody has written on this door yet.</p> : null}
          {comments.map((comment) => (
            <article className="note-card" key={comment.id}>
              <p className="meta">
                {comment.author_name} · {when(comment.created_at)}
              </p>
              <p style={{ whiteSpace: "pre-wrap" }}>{comment.body}</p>
              {comment.author_sub === who.sub ? (
                <form action={deleteComment}>
                  <input type="hidden" name="id" value={listing.id} />
                  <input type="hidden" name="comment" value={comment.id} />
                  <button className="ghost" type="submit">
                    Remove
                  </button>
                </form>
              ) : null}
            </article>
          ))}
          <form className="form" action={addComment}>
            <input type="hidden" name="id" value={listing.id} />
            <label className="field">
              <span>Add a note</span>
              <textarea name="body" maxLength={1200} required placeholder="What did the broker say, or what did you see at the door?" />
            </label>
            <button className="solid" type="submit">
              Post note
            </button>
          </form>
        </div>
      </section>

      <section className="section">
        <h2>Add a link</h2>
        <form className="form" action={addLink}>
          <input type="hidden" name="id" value={listing.id} />
          <label className="field">
            <span>What it is</span>
            <select name="kind" defaultValue="listing">
              {LINK_KINDS.map((kind) => (
                <option key={kind} value={kind}>
                  {kindLabel(kind)}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Label</span>
            <input name="label" required maxLength={120} placeholder="CityFeet listing" />
          </label>
          <label className="field">
            <span>Link</span>
            <input name="url" required type="url" maxLength={600} placeholder="https://" />
          </label>
          <button className="solid" type="submit">
            Save link
          </button>
        </form>
      </section>

      <section className="section">
        <h2>Status</h2>
        <form className="status-form" action={setStatus}>
          <input type="hidden" name="id" value={listing.id} />
          <select name="status" defaultValue={listing.status} aria-label="Status">
            {statuses.map((status) => (
              <option key={status} value={status}>
                {statusLabel(status)}
              </option>
            ))}
          </select>
          <button className="solid" type="submit">
            Update status
          </button>
        </form>
        {listing.tier === "archive" ? (
          <p className="note">Choose “Just added” or “Watching” to pull this screened place onto the board.</p>
        ) : null}
      </section>

      <details className="panel">
        <summary>Correct the facts</summary>
        <form className="form" action={updateFacts} style={{ marginTop: 12 }}>
          <input type="hidden" name="id" value={listing.id} />
          <label className="field">
            <span>One-line read</span>
            <input name="headline" defaultValue={listing.headline} maxLength={160} />
          </label>
          <label className="field">
            <span>Monthly rent, dollars</span>
            <input name="rent_monthly" inputMode="numeric" defaultValue={listing.rent_monthly ?? ""} maxLength={6} />
          </label>
          <label className="field">
            <span>Rent, as we should say it</span>
            <input name="rent_label" defaultValue={listing.rent_label} maxLength={160} />
          </label>
          <label className="field">
            <span>Rent note</span>
            <input name="rent_note" defaultValue={listing.rent_note} maxLength={500} />
          </label>
          <label className="inline">
            <input type="checkbox" name="rent_all_in" defaultChecked={listing.rent_all_in} />
            This figure is all-in
          </label>
          <label className="field">
            <span>Size</span>
            <input name="sqft" defaultValue={listing.sqft} maxLength={80} />
          </label>
          <label className="field">
            <span>Last use</span>
            <input name="prior_use" defaultValue={listing.prior_use} maxLength={160} />
          </label>
          <label className="field">
            <span>Next</span>
            <textarea name="next_action" defaultValue={listing.next_action} maxLength={500} />
          </label>
          <label className="field">
            <span>What could rule it out</span>
            <textarea name="watchouts" defaultValue={listing.watchouts} maxLength={1200} />
          </label>
          <button className="solid" type="submit">
            Save facts
          </button>
        </form>
      </details>
    </main>
  );
}
