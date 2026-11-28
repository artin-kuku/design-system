import type { Metadata } from "next";
import { Notice, Problem } from "@/components/ui";
import { addListing } from "@/lib/actions";
import { viewer } from "@/lib/auth";
import { BOARD_STATUSES, statusLabel } from "@/lib/format";
import { boardProblem, ensureSeed } from "@/lib/seed";

export const metadata: Metadata = { title: "Add a door" };

function one(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value ?? "").trim();
}

export default async function AddPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const who = await viewer();
  if (!who) return null;
  await ensureSeed();
  if (boardProblem()) return <Problem message={boardProblem()} />;
  const sp = await searchParams;
  return (
    <main className="wrap">
      <section className="hero">
        <p className="eyebrow">Second counter</p>
        <h1 className="page-title">Add a door</h1>
        <p className="lede">A new listing, a tip, a closure. Put the address and the link. The rest can wait.</p>
      </section>
      <Notice code={one(sp.notice)} />
      <form className="form" action={addListing}>
        <label className="field">
          <span>Address</span>
          <input name="address" required minLength={4} maxLength={160} placeholder="3300 W 6th St" />
        </label>
        <label className="field">
          <span>Unit</span>
          <input name="unit" maxLength={80} placeholder="Suite 112" />
        </label>
        <label className="field">
          <span>Neighborhood</span>
          <input name="neighborhood" maxLength={80} placeholder="Koreatown" />
        </label>
        <label className="field">
          <span>City</span>
          <input name="city" maxLength={80} defaultValue="Los Angeles" />
        </label>
        <label className="field">
          <span>ZIP</span>
          <input name="zip" maxLength={10} inputMode="numeric" />
        </label>
        <label className="field">
          <span>Monthly rent, dollars</span>
          <input name="rent_monthly" inputMode="numeric" maxLength={6} placeholder="8862" />
        </label>
        <label className="field">
          <span>Rent, as we should say it</span>
          <input name="rent_label" maxLength={160} placeholder="$8,862 / mo, as advertised" />
        </label>
        <label className="field">
          <span>Size</span>
          <input name="sqft" maxLength={80} placeholder="1,135 SF" />
        </label>
        <label className="field">
          <span>Last use</span>
          <input name="prior_use" maxLength={160} placeholder="Former café" />
        </label>
        <label className="field">
          <span>Status</span>
          <select name="status" defaultValue="new">
            {BOARD_STATUSES.map((status) => (
              <option key={status} value={status}>
                {statusLabel(status)}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>One-line read</span>
          <input name="headline" maxLength={160} placeholder="Corner glass. Rent not confirmed." />
        </label>
        <label className="field">
          <span>Why it might work</span>
          <textarea name="summary" maxLength={1200} placeholder="What you saw, and which link has the flyer." />
        </label>
        <label className="field">
          <span>What could rule it out</span>
          <textarea name="watchouts" maxLength={1200} />
        </label>
        <label className="field">
          <span>Next</span>
          <input name="next_action" maxLength={400} placeholder="Ask for the all-in rent in writing." />
        </label>
        <label className="field">
          <span>Listing page</span>
          <input name="listing_url" type="url" maxLength={600} placeholder="https://" />
        </label>
        <label className="field">
          <span>Flyer or brochure</span>
          <input name="flyer_url" type="url" maxLength={600} placeholder="https://" />
        </label>
        <button className="solid" type="submit">
          Put it on the board
        </button>
      </form>
    </main>
  );
}
