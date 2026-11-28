"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  ["/", "Doors"],
  ["/pipeline", "Pipeline"],
  ["/brief", "The bar"],
  ["/add", "Add"],
] as const;

export function Nav() {
  const path = usePathname();
  return (
    <nav className="nav" aria-label="Sections">
      {ITEMS.map(([href, label]) => {
        const current = href === "/" ? path === "/" || path.startsWith("/sites") : path === href || path.startsWith(`${href}/`);
        return (
          <Link key={href} href={href} aria-current={current ? "page" : undefined}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
