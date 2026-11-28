import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap">
      <div className="locked">
        <p className="eyebrow">Second counter</p>
        <h1>That door isn’t here.</h1>
        <p>
          <Link href="/">Back to the board</Link>
        </p>
      </div>
    </main>
  );
}
