import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { viewer } from "@/lib/auth";
import "./globals.css";

const dela = localFont({
  src: "../fonts/DelaGothicOne-Regular.ttf",
  variable: "--font-display",
  weight: "400",
  display: "swap",
});

const ygro = localFont({
  src: [
    { path: "../fonts/YgroSansBeta-Book.ttf", weight: "400", style: "normal" },
    { path: "../fonts/YgroSansBeta-Medium.ttf", weight: "500", style: "normal" },
    { path: "../fonts/YgroSansBeta-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

const gulzar = localFont({
  src: "../fonts/Gulzar-Regular.ttf",
  variable: "--font-farsi",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Which door · KUKU", template: "%s · KUKU" },
  description: "The second counter. Every door KUKU is looking at, with the listing, the flyer, and where it stands.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const who = await viewer();
  return (
    <html lang="en" className={`${dela.variable} ${ygro.variable} ${gulzar.variable}`}>
      <body>
        {who?.simulated ? (
          <p className="banner">Dev server. Notes are signed by a simulated viewer, not a teammate.</p>
        ) : null}
        {who?.stage === "preview" ? (
          <p className="banner">Preview is read-only, so it can’t change the live board.</p>
        ) : null}
        <header className="mast">
          <Link href="/">
            <img className="wordmark" src="/brand/wordmark-white.svg" alt="KUKU" />
          </Link>
          <div className="mast-side">
            <p className="team">Artin · Reza · Shahla · Mohammad</p>
            <Link className="deadline" href="/brief">
              Hand off by Jan 31
            </Link>
          </div>
        </header>
        {who ? (
          children
        ) : (
          <main className="wrap">
            <div className="locked">
              <p className="eyebrow">Second counter</p>
              <h1>The board is for the four of us.</h1>
              <p>Sign in with Cursor to open the doors, the flyers, and the notes.</p>
            </div>
          </main>
        )}
        {who ? <Nav /> : null}
      </body>
    </html>
  );
}
