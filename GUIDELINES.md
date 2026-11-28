# KUKU Design System — Guidelines for Figma Make

> Paste this file into the **Guidelines** section of the Make kit. It tells Make how to use `@kuku/design-system`.

## Who KUKU is

KUKU — Persian Counter & Grill, 318 N. La Brea Ave, Inglewood, CA. Fast-casual Persian food cooked by the Esfahani family. The brand reframes 16th-century Persian heritage as **playful, friendly, witty, and authentic** — heritage made approachable, never gatekept.

- **Positioning:** Casually witty Persian food for everyone.
- **Guardrail:** the cultural angle is counter-narrative, never political. Talk about food, family, humor, diaspora life. **Never** current Iranian politics or geopolitics.

## Setup (always do this first)

```js
import "@kuku/design-system/styles.css"; // fonts + tokens + component classes
import { Button, Badge, StampTag, Eyebrow, Display, Farsi, Card, MenuCard,
         Field, Input, Select, Textarea, Logo, Ornament, Photo,
         FrameStamp, FramePlate, FrameWindow, FrameStrip, FrameSheet,
         logos, mascots, ornaments, stickers, photos, shapes, tokens } from "@kuku/design-system";
```

Set the page background to `var(--color-cream)` (`#F7F1EA`). Pure white is for cards only.

Building a web page or a 1920×1080 slide? Also load the live sites' parts: `import "@kuku/design-system/web.css";` (classes prefixed `kw-`, see **Web** and **Slides** below).

## Color — the 50 / 30 / 20 rule

- **Jade `#17482D`** is the dominant color, ~50% of any composition. It IS the brand.
- **Mustard `#E9AB0F`** is the accent, ~30% — CTAs, callouts, eyebrows, ornaments, stamp shadows.
- **Cream/white** is ~20% negative space.
- **Guava `#CD5647`** is tertiary only (5–10%): spicy badges, one accent word. Never a primary background.
- **Isabelline `#DDD3D2`** is a soft neutral for disabled states and quiet fills.

**Approved pairings:** jade-on-white (default), white-on-jade (high-contrast secondary), jade-on-mustard (CTA/accent block).
**Never:** mustard-on-guava (vibrates), jade-on-guava (low contrast), mustard ornaments on mustard grounds, green-heavy ornaments on jade grounds.

Use **two-color blocking** — split layouts 50/50 jade+mustard or jade+white. No four-color confetti. **No gradients. No noise/grain. No frosted glass / backdrop-filter.** Flat color; photography is the only place tonal range lives.

## Typography

Four families, all self-hosted by `fonts.css` (Gulzar ships under the OFL):

- **Dela Gothic One** (`var(--font-display)`) — display face. Uppercase-only, loud. **Use exactly ONCE per composition** for the hero headline via `<Display size="hero|1|2">`. Wrap one word in `<em>` to turn it mustard. Never stack two display headlines.
- **Ygro Sans** (`var(--font-body)`) — everything else. Book 400 / Medium 500 / Bold 700. H1–H4 are Ygro Sans Bold, jade, `letter-spacing:-0.01em`, `line-height:1.1`. Body is 16px / 1.5.
- **Gulzar** (`var(--font-farsi)`) — the only Farsi face. Nastaliq, RTL, guava on light / mustard on jade, ~1.2× the paired Latin. Pair English + Farsi when culturally meaningful, e.g. *No Ta'arof / بی‌تعارف*. Use `<Farsi>`. No fallback — never Vazirmatn or a Latin face.

Scale: display-hero 132 · display-1 88 · display-2 64 · h1 48 · h2 36 · h3 26 · h4 20 · body-lg 18 · body 16 · body-sm 14 · caption 12.

**The KUKU wordmark is a custom logotype.** Always place `<Logo>` — never typeset "KUKU" in Dela Gothic.

**Length-aware headlines (social frames):** ≤4 words → 72px · 5–7 words → 56px · ≥8 words → 40px. Headlines must never clip or overlap a logo or ornament.

## Voice & copy

Playful · Friendly · Witty · Authentic. Write the way the Esfahani family talks at the counter.

- Casual, real-people talk with a bit of wit: *"We're KUKIN' up something good."*
- Light-hearted and inviting: *"Have you gone KUKU today?"*
- Simple, trustworthy, direct. No jargon. No "artisanal / curated / culinary experience."
- Wit guides, never lectures. A pun lands once, then get out of the way.
- First person plural ("we", "our kitchen"); reader is "you".
- Display headlines ALL CAPS (the font is uppercase-only). Body sentence case. Buttons Title Case ("Order Pickup", "See the Menu").
- Em dashes welcome. Exclamation points sparingly.
- **Emoji: never in product UI, menus, or print.** Sparingly on organic social only.
- **Never show prices on social posts.** Prices belong on menus (`<MenuCard price>`) and menu PDFs only.

Taglines to drop in: "Have you gone KUKU today?" · "Herb, spice & everything nice" · "We're KUKIN' up something good" · "Authentic Persian Taste" · "Persian Made [easy / fresh / delicious]".

## Components

### Button — `<Button variant size>`
- `primary` — jade fill, white text. Default CTA. Hover → jade-soft. Press → jade-deep, content shifts down 1px (no scale).
- `secondary` — mustard fill, jade text.
- `ghost` — transparent, 1.5px jade border.
- `stamp` — mustard fill + 4px hard jade offset shadow (`--shadow-stamp`). Use for the one loud CTA ("Go KUKU →").
- `disabled` — isabelline fill, muted text.
- Pill radius (999px), Ygro Sans Bold 14px, 12×22 padding. Sizes `sm|md|lg`.
- One display headline → one paragraph → one CTA. **No more.**

### Badge — `<Badge tone>` · `jade | mustard | guava | iso | outline`
Uppercase 12px Ygro Bold, 0.06em tracking, pill. e.g. New / Catering / Spicy / Vegan / Gluten Free.

### StampTag — `<StampTag>`
Screen-printed mustard tag, 6px radius, 3px hard jade offset. e.g. FAMILY RECIPE.

### Eyebrow — `<Eyebrow>`
Flat mustard pill above a headline (20px, 800 weight, 0.16em). **No shadow on pills — hard shadows are for rectangles only.** On mustard grounds use `onMustard` (inverts to jade).

### Card — `<Card tone="white|jade|mustard">`
22px radius, `--shadow-sm` at rest → `--shadow-md` on hover. No rotation, no scale. White card on cream page needs no border. Optional single ornament at a corner (0° rotation).

### MenuCard — `<MenuCard image title description price>`
White, 22px radius, 84px photo thumb (16px radius), Ygro Bold 16 title, 13px muted description, price right-aligned. **Menus only.**

### Forms — `<Field label help error>` + `<Input>` / `<Select>` / `<Textarea>`
1.5px `--border-default` border, 10px radius, white fill, jade text, 14px. Focus: jade border + 3px `rgba(23,72,45,0.15)` halo. Labels 11px uppercase jade. Error: guava border.

### Logo — `<Logo variant tone height>`
Preference order: `lockup` (mascot + wordmark, default) → `stacked` → `horizontal` (footers, narrow bands, social mastheads). `tone="white"` on jade. Clear space = width of the bird element. Minimum 90px digital.

### Ornament — `<Ornament ground corner kind>`
**Treatment A (default):** a single ornament, top-right or bottom-right corner, partially bled off the right edge, 140px wide, 0° rotation, native colors, full opacity. **Treatment B** (jade type-only compositions, no photo): two *different* ornaments on opposite corners (TR + BL), both bled. **Treatment C** is the ornament grid pattern below. `ground` auto-picks a color-safe ornament (`flower-1` on cream/jade, `tulip-mixed` or `rose` on mustard). Parent must be `position:relative; overflow:hidden`.
- Never recolor with CSS filters, never rotate >5°, never reduce opacity, never cluster three ornaments, never crop or distort.
- Ornaments are decorative. **They are not UI icons.** For functional icons (cart, search, chevron) use Lucide at 1.5px stroke in jade — and flag that as a substitution.

### Photo — `<Photo src kind>`
`kind="portrait"` anchors `object-position: center 28%` so faces survive crops. `food`/`scene` center. Photos live in `photos.*` (26 real KUKU shots with `kind` pre-tagged). Photography vibe: casual, authentic, natural light, hands in frame, simple ceramics. No sterile stock, no fine-dining moodiness, no AI food.

## Social frames (1080×1080 / 1920×1080) — `Frame*`

Five named frames; pick by surface. All enforce: 64px text-safe inset, 128px top masthead reserve (horizontal wordmark TL), 112px bottom reserve, one ornament BR (TR on Sheet), face-safe crops, length-aware titles, **no prices, no eyebrow pills on Plate/Window**.

1. **`FrameStamp`** — full-bleed photo + stacked wordmark in one corner. Pure editorial, no copy.
2. **`FramePlate`** — photo card with 12px mustard stamp shadow; caption on ONE baseline: `Tāhchīn · Saffron-crusted chicken & rice cake`.
3. **`FrameWindow`** — photo card (16px stamp) + headline (+ optional one-line body). Photo flexes to fill; copy hugs the photo.
4. **`FrameStrip`** — 1920×1080 banner: photo + jade/mustard block with eyebrow + Dela Gothic title. `side="bottom|top|left"`.
5. **`FrameSheet`** — cream contact sheet: eyebrow + title + six 3×2 photo cells.

Grounds: `cream | jade | mustard`. Stamp shadow is mustard on cream/jade, jade on mustard.

## Ornament grid (pattern) — `<OrnamentGrid preset>`

KUKU's pattern is a **checker of brand-colour tiles with one ornament per tile**, not a repeating wallpaper. Use it as a brand-book spread, packaging wrap, wall graphic, Instagram profile tile, story background, phone wallpaper, or a 1-row accent band in a footer / email header / packaging edge. It is the only place ornaments may sit next to each other.

Nine locked presets — use these, don't compose by hand: `original` 4×3 (brand book, packaging, walls) · `square` 3×3 (Instagram) · `square-logo` 3×3 with the wordmark centre (profile tile) · `story` 3×5 (stories, posters, menu boards) · `phone` 4×9 (wallpaper) · `strip` 6×1 (accent band) · `strip-logo-5` 5×1, `strip-logo` 7×1, `strip-logo-wide` 9×1 (bands with the wordmark centre). `preset="custom" cols rows` generates any size by the six rules.

The six rules (the generator enforces them; check them when editing a tile):
1. **Variety** — every ornament appears once per grid; birds capped at two; in large grids an ornament never returns within two tiles.
2. **Neighbours** — touching tiles (diagonals included) never share a family: stem, bird, bloom, radial, solid shape, paisley, frame, mascot, logo.
3. **Weight** — heavy solids (rosette, paisley, arch, saffron flower) never sit side by side; light stems and birds space them out.
4. **Direction** — stems, birds and the paisley face *into* the grid (or toward the logo). Mirroring is the only transform; never rotate or crop.
5. **Colour** — white on one lattice; jade, mustard, isabelline and guava on the other. Gold ornaments sit on jade. Mustard and guava never touch. One mascot per grid: jade on light tiles, white on jade/guava.
6. **Contrast** — an ornament never shares a colour with its tile; pairings below the brand threshold are forbidden (never guava-on-mustard, never jade-heavy on guava).

Tiles touch (`gap=0`) by default — the brand-book look. `gap`/`radius` are allowed for web cards. Export with `renderGridPng({ preset })` at the preset's native width (3000–7200px). All nine presets are pre-rendered in `assets/pattern/grids/grid-<preset>.png` for tools that can't run the generator (Canva, print). Solid shapes come in jade and mustard (rosette also guava) via `solidShapes.*`; the wordmark tile exists in jade, white and cream — never gold/mustard, never red/guava.

## Farsi — the "say it" pairing
English name (Ygro Bold) → Farsi in **Gulzar** (bundled in `fonts/`) at ~1.2× the Latin, guava on light / mustard on jade, RTL, one line → `say it · tah-CHEEN` with the stressed syllable bold → optional one-line meaning. `<Farsi>` is Gulzar everywhere — no Vazirmatn. Greetings: Nooshe jan نوش جان · Mehmooni مهمونی · Befarmaeed بفرمایید · Bi ta'arof بی‌تعارف. Gulzar has one weight. It reads heavy when set small, bolded, or in dark jade — so **never `font-weight` above 400, never synthetic bold**, size it ~1.2× the Latin (1.5–2× when it is the hero word), and set it in **guava** on light grounds (mustard on jade). Hairline-thin at display size is the look — see the Slushie poster and the menu.

## Social — dish-launch carousel
Reference: `socialSeries.bulgogi*`. 1080×1350, five slides: Hook → Reveal → Korean half → Persian half → Why we made it. Skeleton on every slide: jade block over cream or mustard (seam ~62%), eyebrow TL 0.16em caps, wordmark TR (white on jade / jade on cream — never red), Dela headline with one accent word (mustard on jade, guava on cream), one paragraph, photo cut-out straddling the seam, mascot BR. Foreign words set huge in their own script — Farsi in Gulzar **400 only**. No prices. Drink posters follow `socialSeries.slushie*`.

## Menus, packaging, TOND, motion
- **Menus**: jade wave band (the brand's only organic edge; menus only), name · Farsi · price rows with tabular numerals, V/VG dot markers, mustard protein stamp card (3px jade offset), catering footer. Prices live here only. Art in `menuArt.*`.
- **Packaging**: cream card inset ≥10mm on jade, 4mm radius, one ornament bled off its edge; the host mascot (`mascots.host`) in a mustard mihrab niche (`solidShapes.mihrabMustard`); QR on a cream tile with a mustard stamp shadow. Smallest print type 5.8pt caps; no hairlines.
- **TOND** (hot sauce): a product line, not a brand — same palette and type, Farsi تند leads the Latin name, KUKU endorses in a jade band. Assets in `tond.*`.
- **Motion** (reels, end frames): the garden (`pattern.*`) is already moving — leaves flap ≤4.8°, flowers sway ≤4.6°; one event per piece; display lines land 0.35s apart (jade · mustard · guava on cream); Farsi writes itself in word by word. 220ms ease-out for Latin type. Never scale-pop.

## Web — kukucafe.com & kuku.catering

Both live sites are the reference for any web page. They are separate on purpose: **kukucafe.com** is the restaurant (QR codes at the counter send guests there; Order Now goes straight to the Cash App / Square ordering page), **kuku.catering** is catering. Each links to the other — "Get Catering" in the cafe nav opens kuku.catering in a new window; the catering footer and cafe sign point back to the cafe.

**Shared parts** (build new pages from these and the tokens):
- **Ratings row** — the reviewers' own Google and Yelp logos (`web.pressGoogleWhite`, `web.pressGoogleReviews`, `web.pressYelp`), the score in mustard, the count beneath. Never recolour or redraw a reviewer's logo, and keep the numbers current (4.9 · 300+ on Google, 4.8 · 200+ on Yelp, checked 27 Nov 2026).
- **"They said it"** — The Infatuation's line in jade with guava quotation marks, then a drifting reel of jade review cards with five mustard stars and a 6px mustard stamp (`--shadow-stamp-review`). Quote exactly.
- **Stamped photo card** — real photos, 22px radius, 12px mustard stamp (`--shadow-stamp-photo`; jade on mustard).
- **Marquee** — a tilted line of mustard Dela on jade ("Gone KUKU yet?").
- **Accent strip** — the Ornament Grid as one row (`web.strip*` SVGs keep their own inks).
- **Eyebrow pills**, **pill buttons**, a **text link** as the second action, Ygro Sans for everything but the headline.

**kuku.catering** — lead-first, "Feed the whole crowd." Sticky cream nav (wordmark · Family Style · Boxed Meals · Special Events · Menu & Prices · Contact · *Choose Your Catering*) → jade hero with eyebrow, Dela headline, description, mustard button + text link, ratings row, stamped photo and a rosette medallion on the seam → **Choose how we cater.** three offer cards (Family Style · Boxed Meals · Special Events, photos `photos.offer*`; prices are allowed here) → **How it works.** three numbered steps on white → **Cooked by Reza and Shahla.** portrait + check list → "They said it" → mustard **Planning regular meals?** band with the thumbs-up mascot → the cafe sign (marquee, mascot, address, pill links) → the accent strip → jade footer. Service pages use a smaller hero (40–48px); Menu & Prices and Contact use a text-led one (36–44px). Phones get a burger labelled "Menu", a tray of three service pills under the bar, and a jade price bar fixed at the foot of the order flows.

**kukucafe.com** — order-first. Transparent header over a photo hero (horizontal wordmark, Home · Menu · Our Story · Get Catering · Gift Cards · Contact Us, a mustard ORDER ONLINE pill) → "Persian Roots. Bold Tastes. Local Love." with ORDER NOW and the ratings → a jade wave edge → **Two ways to eat KUKU.** on jade: the cafe card on cream, the catering card on mustard → "They said it" → "Get Ready to get KUKU'd!" on mustard → "Taste the Culture." over the pattern → marquee → cream footer with the mascot, the address in Dela, social icons and the newsletter.

**Web type:** hero headline Dela uppercase 46–56px; section `h2` clamp(28px, 3.4vw, 38px); body 17/1.55; eyebrow 12px, .12em tracking. **Layout:** `--layout-wrap` 1160px, `--layout-gutter`, section padding clamp(52px, 7vw, 96px), sticky header `--layout-nav-height` 72px. **Focus:** 3px mustard outline, 3px offset; fields add the jade border and `--focus-halo`. **Motion:** hero copy rises in turn, photos settle onto their stamp, strip ornaments stamp in one by one, the mascot rises into bands; all of it stops under `prefers-reduced-motion`.

**Farsi on web:** none in heroes. Gulzar 400 only, guava on light, mustard on jade, ~1.2× the Latin — in menu rows and greetings.

### `web.css` — the `kw-` classes

Classes map 1:1 to the live sites (`kw-btn` = `.btn` on kuku.catering, `kw-offer` = `.offer` …). Every value comes from `tokens.css`. The React components keep their `kk-` classes; don't mix the two in one page.

| Part | Classes |
| --- | --- |
| Buttons | `kw-btn` + `kw-btn-primary` · `kw-btn-mustard` · `kw-btn-ghost` · `kw-btn-stamp`, sizes `kw-btn-sm` / `kw-btn-lg`; `kw-textlink`; `kw-pill-link`; `kw-on-jade` on jade |
| Eyebrow | `kw-eyebrow`, `kw-on-mustard` |
| Photo | `kw-photo-card`, `kw-tall`, `kw-on-mustard` |
| Header | `kw-nav`, `kw-nav-in`, `kw-nav-logo`, `kw-nav-links` |
| Hero | `kw-hero`, `kw-hero-grid`, `kw-hero-sub`, `kw-hero-actions`, `kw-hero-orn`, `kw-proof` |
| Sections | `kw-wrap`, `kw-section`, `kw-white`, `kw-section-head` |
| Offers | `kw-offers`, `kw-offer`, `kw-offer-body`, `kw-offer-sub`, `kw-cue`, `kw-offer-ex` |
| Steps · checks · split | `kw-steps`, `kw-step` · `kw-check` · `kw-split`, `kw-split-copy` |
| Reviews | `kw-said-*` |
| Band | `kw-band`, `kw-band-in`, `kw-band-mascot` |
| Marquee · cafe sign | `kw-mq-*` · `kw-cafe-*` |
| Accent strip | `kw-accent-strip` (`kw-12`), `kw-tile` + `kw-tile-white` / `-guava` / `-mustard` / `-jade` |
| Footer | `kw-footer`, `kw-footer-grid`, `kw-fine` |
| Forms | `kw-field`, `kw-help`, `kw-field-err`, `kw-invalid`, `kw-chips`, `kw-chip` |
| Two ways | `kw-ways`, `kw-way`, `kw-way-btn` |

**Open items (not yet decided — don't treat either side as the rule):**
- Hover: the brand rule below says buttons darken and never move; the live kuku.catering buttons rise 2px onto `--shadow-lift` and mustard lightens to `--color-mustard-hover`, press scales to 98%. `web.css` carries the live behaviour.
- Emoji: kuku.catering's marquee puts 😜 / 😋 before each phrase (`kw-mq-emoji`), against the emoji-only-on-social rule.
- kukucafe.com still uses Poppins as a stand-in for Ygro Sans and a cream of `#F7F6F3`, and its white-on-mustard ORDER buttons fall short on contrast (about 2:1).

## Slides — the 1920 × 1080 deck

Reference: the second-location business plan (Nov 2026). Classes in `web.css`.

- **Grounds:** cream slides (jade titles, one guava accent word) and jade slides (white type, mustard numbers and accent words) — `kw-slide`, `kw-slide kw-jade`.
- **Ornament spine:** the Ornament Grid as one column, 154px wide down the left edge (`pattern.spineMascotEating` / `pattern.spineMascotThumbsup`, class `kw-slide-spine`); content starts at 224px, right margin 88px.
- **Eyebrow:** an uppercase mustard pill, 24px Ygro Bold, 3.8px tracking (`kw-slide-eyebrow`).
- **Type:** display 120 (Dela, `kw-slide-display`) · number 72 (`kw-slide-number`) · title 56 (`kw-slide-title`) · statement 44 · body 32 · caption 24 — Ygro Sans.
- **Frames and boxes:** 3px jade keyline, `--radius-slide` (6px), `--shadow-stamp-photo`; on jade the keyline drops (`kw-frame`, `kw-box`, `kw-box-jade`).
- **Footer row:** the source of every number on the left from 224px (`kw-slide-src`), the page number on the right (`kw-slide-num`), both 24px muted (cream on jade). Every figure carries its source.
- **Farsi** on slides follows the say-it pattern: Gulzar 64px in mustard on jade, then `say it · tah-CHEEN`.

## Layout

- 12-column grid on web. Generous white (or isabelline) space. KUKU never feels cluttered.
- Cartouche shapes (`shapes.*` masks, `stickers.cartouche*`) may break the grid — let one hang into a margin. Don't fake a cartouche with `border-radius`.
- Borders: none, or 1.5px solid jade. No hairline gray dividers — use cream-vs-white surface contrast.
- Shadows: soft elevation (`sm/md/lg`) for cards and floating UI; hard-edge stamp for stickers, badges, CTAs. No inner shadows, no neumorphism.
- Radii: cards 14/22px, primary CTAs pill, secondary 14px, inputs 10px (`--radius-field`), slide frames 6px (`--radius-slide`).
- Transparency: only a 60% jade overlay on hero photography to lift white type, or a cream-to-transparent protection band behind text on a photo.

## Motion

Restrained — a restaurant, not SaaS. Default 220ms `--ease-out` fades + 4–8px slide-ins. `--ease-bounce` is reserved for the mascot entering frame. **No parallax, no scroll-triggered theatrics.** Hover never scales; press offsets 1px down.

## Mascot

Poses in `mascots.*` (main, thumbsup, eating, drinking, utensils; white1–4 for dark grounds). The mascot is itself an ornament: one per composition, anchored to a corner or edge, never tiled, never recolored. Vector mascot exists only inside `logos.lockup*` SVGs.

## Do / Don't (quick check before shipping)

**Do:** jade dominant · one Dela Gothic headline · Ygro Sans body · place the real logo file · one bled ornament (or a locked grid preset) · cream page, white cards · pill CTAs · flat color.
**Don't:** two display headlines · typeset "KUKU" · gradients/grain/glass · recolored or rotated ornaments · emoji in UI · prices on social · guava backgrounds · mustard-on-guava · political commentary · text under a logo or ornament.
