# KUKU Design System

Brand tokens, fonts, assets, and React 18 components for **KUKU — Persian Counter & Grill** (Inglewood, CA).
Built for Figma Make kits and production Vite/React apps.

- `GUIDELINES.md` — the rulebook (paste into a Figma Make kit's Guidelines)
- `ASSET-URLS.md` — raw URLs for every file (paste into Figma Make chat)
- `src/` — `tokens.css`, `fonts.css`, `styles.css`, `web.css` (the kukucafe.com / kuku.catering web components and the 1920×1080 slide layout, classes prefixed `kw-`), React components (`components.js`, `frames.js`, `grid.js` — the ornament grid pattern), asset registry (`assets.js`)
- `tokens/tokens.json` — W3C design tokens (import into Figma Variables)
- `assets/` — logos, wordmarks, mascots, ornaments, stickers, cartouche masks, print dielines, photos (screen-res), `web/` (the files the live sites use: header wordmark, 320px ornaments, accent-strip SVGs, reviewer logos), `pattern/spine-*.png` (the grid as a slide spine)
- `fonts/` — Dela Gothic One, Ygro Sans Book/Medium/Bold, Gulzar (Farsi)
- `PUBLISH.md` — how to publish to npm for a reusable Make kit
- `brand-pack/` — the portable version for Canva, AI chat and other teams (start with `brand-pack/00-START-HERE.md`)
- `SKILL.md` — the `kuku-design` skill, so Claude can load this repo as a brand skill

```js
import "@kuku/design-system/styles.css";
import { Button, Logo, Ornament, FrameWindow, OrnamentGrid, photos } from "@kuku/design-system";

// web pages and slides (kukucafe.com / kuku.catering parts)
import "@kuku/design-system/web.css";
import { web } from "@kuku/design-system"; // web.navWordmarkJade, web.pressYelp …
```

### 1.4.0 — Nov 2026

Brought up to date with kukucafe.com, kuku.catering and the second-location deck:
- `src/web.css` — the live sites' parts as `kw-` classes (buttons, nav, hero, offer cards, steps, review reel, CTA band, marquee, cafe sign, accent strip, footer, form fields, "Two ways to eat KUKU") and the slide layout (spine, eyebrow, frames, boxes, footer row).
- New tokens: `--color-mustard-hover`, `--focus-halo`, `--shadow-stamp-review`, `--shadow-stamp-photo`, `--shadow-lift`, `--radius-field`, `--radius-slide`, `--ease-spring`, `--layout-wrap`, `--layout-gutter`, `--layout-nav-height`, `--layout-slide-width` (also in `tokens.json` and `tokens.js`). Nothing was renamed or removed.
- New assets: `assets/web/`, four photos (`offer-*`, `cafe-storefront`), two slide spines; registered in `assets.js` as `web.*`, `photos.offer*`, `photos.cafeStorefront`, `pattern.spine*`.
- `GUIDELINES.md` — new **Web** and **Slides** sections, with the open questions flagged.
