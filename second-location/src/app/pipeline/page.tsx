import type { Metadata } from "next";
import Link from "next/link";
import { Problem } from "@/components/ui";
import { viewer } from "@/lib/auth";
import { money, statusLabel } from "@/lib/format";
import { searchListings } from "@/lib/queries";
import { boardProblem, ensureSeed } from "@/lib/seed";

export const metadata: Metadata = { title: "Pipeline" };

const COLUMNS = [
  ["replied", "Broker replied"],
  ["sent", "Inquiry sent"],
  ["watch", "Watching"],
  ["new", "Just added"],
  ["hold", "On hold"],
  ["pass", "Pass"],
] as const;

export default async function PipelinePage() {
  const who = await viewer();
  if (!who) return null;
  await ensureSeed();
  if (boardProblem()) return <Problem message={boardProblem()} />;
  const { rows } = await searchListings({ tier: "board", limit: 80, offset: 0 });
  return (
    <main className="wrap">
      <section className="hero">
        <p className="eyebrow">Second counter</p>
        <h1 className="page-title">Where each door stands</h1>
        <p className="lede">Swipe across. Open a card for the listing, the flyer, and the notes.</p>
      </section>
      <div className="columns">
        {COLUMNS.map(([status, label]) => {
          const items = rows.filter((row) => row.status === status);
          return (
            <section className="column" key={status}>
              <h2>
                {label} · {items.length}
              </h2>
              {items.length === 0 ? <p className="note">Empty.</p> : null}
              {items.map((listing) => (
                <Link className="mini" key={listing.id} href={`/sites/${listing.id}`}>
                  <strong>{listing.address}</strong>
                  <span className="meta">
                    {listing.neighborhood}
                    {listing.rent_monthly ? ` · ${money(listing.rent_monthly)}` : listing.rent_label ? ` · ${listing.rent_label}` : ""}
                  </span>
                </Link>
              ))}
            </section>
          );
        })}
      </div>
      <p className="note">
        A screened place that isn’t on the board stays in <Link href="/?view=archive">all screened</Link>. Pull it over by
        changing its status to {statusLabel("new").toLowerCase()}.
      </p>
    </main>
  );
}
