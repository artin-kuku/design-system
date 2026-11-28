import type { Metadata } from "next";
import { DocStack } from "@/components/ui";
import { viewer } from "@/lib/auth";
import type { DocLink } from "@/lib/types";

export const metadata: Metadata = { title: "The bar" };

const DOCS: DocLink[] = [
  {
    id: 1,
    listing_id: "brief",
    kind: "other",
    label: "Live search tracker",
    url: "https://docs.google.com/spreadsheets/d/1NZ0MJEoiEstUyuEFYYAdB_nrnR5bZmXNCkx5N1PZIGE/edit",
    sort: 0,
  },
  {
    id: 2,
    listing_id: "brief",
    kind: "other",
    label: "Drive folder · search export",
    url: "https://drive.google.com/drive/folders/1rpBFRnjN4Mq5bowVcBYV3jONsiWkS9TQ",
    sort: 1,
  },
  {
    id: 3,
    listing_id: "brief",
    kind: "other",
    label: "kukucafe.com",
    url: "https://kukucafe.com",
    sort: 2,
  },
  {
    id: 4,
    listing_id: "brief",
    kind: "other",
    label: "kuku.catering",
    url: "https://kuku.catering",
    sort: 3,
  },
];

const STEPS = [
  ["Nov 21–27", "Written quotes for the first three doors. Suite, possession, base, NNN, key money, photos, who can negotiate."],
  ["By Dec 4", "Stand at the door. Two weekdays and a Saturday. Lunch, midafternoon, dinner. Talk to two neighbors, separately."],
  ["By Dec 11", "Two doors plus a backup. Fit-out, permits, wages, insurance, and who actually puts in cash."],
  ["By Dec 18", "Pick one and negotiate. An LOI alone does not end the search."],
  ["Jan 4–15", "Finish the paper. Use, delivery, equipment, the loan, possession."],
  ["By Jan 31", "Sign and hand it to a named operator, or write down the pass and keep the backup."],
];

export default async function BriefPage() {
  const who = await viewer();
  if (!who) return null;
  return (
    <main className="wrap">
      <section className="hero marked">
        <p className="eyebrow">Second counter · the bar</p>
        <h1 className="display">
          The <em>bar</em>
        </h1>
        <p className="farsi" dir="rtl" lang="fa">
          بفرمایید
        </p>
        <p className="lede">
          One kitchen in Inglewood. A second counter somewhere people can see it. Tiny is fine. Hidden is not.
        </p>
        <img className="ornament" src="/brand/flower.png" alt="" />
      </section>

      <div className="grid two" style={{ marginTop: 12 }}>
        <div>
          <img className="portrait" src="/brand/counter.jpg" alt="The KUKU counter in Inglewood" />
          <p className="meta">Inglewood. 318 N La Brea. The kitchen that would supply the second counter.</p>
        </div>
        <div className="rules">
          <article className="rule">
            <strong>Visible from the sidewalk</strong>
            A crowd at the door, or traffic that can see the glass. A bay behind another tenant is a pass.
          </article>
          <article className="rule">
            <strong>$9,000 to $11,000 all-in</strong>
            Lower is welcome. The ceiling includes the landlord’s mandatory charges, not just base rent.
          </article>
          <article className="rule">
            <strong>Reheat and serve</strong>
            About 78% of what Inglewood sells needs no grill and no fryer. A former light-food counter can work. A hood is a plus, not a rule.
          </article>
          <article className="rule">
            <strong>Westside of the search, not Santa Monica city</strong>
            West Hollywood, Koreatown, East Hollywood, Fairfax, Melrose, Palms. Santa Monica Boulevard in WeHo counts. The City of Santa Monica does not.
          </article>
          <article className="rule">
            <strong>A written quote before a tour</strong>
            An ad is not the landlord. A closure is not a vacancy. Block crime stats are not the door.
          </article>
        </div>
      </div>

      <section className="section">
        <h2>Inglewood, for scale</h2>
        <p className="prose">
          Square, November 2025 through October 2026: $269,569 net sales and 7,034 orders. A typical day is 21 orders.
          The average, pulled up by festival days, is 24. The busiest day was 331. That shows what the kitchen can cook.
          It is not a forecast for a new address.
        </p>
        <p className="prose">
          The November location brief says a second counter at $10,000 a month needs about 135 orders a day to cover the
          illustrated costs, at a $24 net ticket. The proposal deck rounds the plan to 126. Both numbers are a test to
          take to the sidewalk.
        </p>
      </section>

      <section className="section">
        <h2>Through January 31</h2>
        <div className="steps">
          {STEPS.map(([when, text]) => (
            <article className="step" key={when}>
              <strong>{when}</strong>
              <span>{text}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Who’s on this</h2>
        <div className="rules">
          <article className="rule">
            <strong>Artin</strong>
            Running the search. Notes to brokers go from artin@kukucafe.com.
          </article>
          <article className="rule">
            <strong>Reza</strong>
            Chef. The kitchen, the menu, and whether a bay can actually reheat what we sell.
          </article>
          <article className="rule">
            <strong>Shahla</strong>
            Partner. The read on the block and the room.
          </article>
          <article className="rule">
            <strong>Mohammad</strong>
            Partner. Financing is still unconfirmed, and it is not written down here.
          </article>
        </div>
      </section>

      <section className="section">
        <h2>The files</h2>
        <p className="kicker">The board is the snapshot from November 23, plus anything we add. The sheet is still the working tracker.</p>
        <DocStack links={DOCS} />
      </section>
    </main>
  );
}
