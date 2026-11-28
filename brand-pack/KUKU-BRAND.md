# KUKU — Brand Brief

**Read this first. If you read nothing else, read §1.** This document is written so that a person with Canva, or an AI model with no other context, can produce work at the level of KUKU's existing assets. Rules are phrased as decisions, not descriptions.

Files referenced here live in the sibling folders (`logos/`, `ornaments/`, `photos/`, `templates/` …). **Always place the real file. Never redraw, retype, recolor, or regenerate a KUKU asset.**

---

## 1. The 60-second version

KUKU is a fast-casual Persian counter & grill in Inglewood, CA, cooked by the Esfahani family. It makes 16th-century Persian heritage feel **playful, friendly, witty, and authentic** — never gatekept, never political.

1. **Jade `#17482D` is the brand.** It covers ~50% of any composition. Cream `#F7F1EA` is the page; white is for cards.
2. **Mustard `#E9AB0F` is the accent** (~30%): the CTA, the eyebrow, one highlighted word, the ornament, the stamp shadow.
3. **Guava `#CD5647` is a spice**, 5–10% at most. One word, one badge. Never a background.
4. **One display headline per piece**, in Dela Gothic One, ALL CAPS. Everything else is Ygro Sans.
5. **The wordmark is a logotype file**, not a font. Place `logos/…`; never typeset "KUKU" as a stand-in for the logo. (Inside a tagline — *Have you gone KUKU today?* — it's a word in the headline: same font, colored mustard.)
6. **One ornament, bled off the right edge**, 0° rotation, native colors, full opacity. Picked by ground (see §5).
7. **Headline → one paragraph → one CTA. Stop.** KUKU never feels cluttered.
8. **Photos are real KUKU photos** from `photos/`. No stock, no AI food, no filters.
9. **Flat color only.** No gradients, grain, glass, drop-shadow haze, or tilt. Hard-edge "stamp" shadows are the only shadow with personality.
10. **Voice:** the family talking at the counter. Witty once, then get out of the way. No prices on social. No politics, ever.

---

## 2. Color

### Values

| Name | Hex | Role |
| --- | --- | --- |
| Jade | `#17482D` | Dominant. Backgrounds, headlines on light, primary buttons. |
| Jade Deep | `#0F3220` | Press states, deep shadows. |
| Jade Soft | `#2A6A45` | Hover, secondary surfaces. |
| Mustard | `#E9AB0F` | Accent. CTAs, eyebrows, highlighted word, stamp shadows. |
| Mustard Dim | `#C7900A` | Mustard hover/press. |
| Guava | `#CD5647` | Tertiary. Spicy badge, one accent word. Never a ground. |
| Cream | `#F7F1EA` | Default page / paper. |
| White | `#FFFFFF` | Cards and content blocks only. |
| Isabelline | `#DDD3D2` | Soft neutral: disabled, quiet fills. |
| Ink | `#0F2A1B` | Body text on light. |
| Muted | `#4A5A4F` | Captions, secondary text on light. |

### Recipes by ground — pick one, then everything else follows

**Cream ground** (print, web pages, menus, one-pagers)
Headline jade with **one word in guava** (optional) · body ink · eyebrow mustard pill with jade text · CTA jade pill with white text · cards white · ornament `flower-1` · logo jade.

**Jade ground** (social heroes, headers, story backgrounds, deck title slides)
Headline white with **one word in mustard** · body white · eyebrow mustard pill · CTA mustard pill with jade text · ornament `flower-1` only (green ornaments vanish on jade) · logo white.

**Mustard ground** (accent panels, banner blocks, CTA strips — never a whole page)
Headline jade · body jade · eyebrow jade pill with mustard text · CTA jade pill · ornament `tulip-mixed` or `rose` (mustard ornaments vanish on mustard) · logo jade.

**Two-color blocking** is the default layout move: split 50/50 jade + mustard, or jade + cream. Never four colors in one piece.

### Pairings

Approved: jade-on-cream/white · white-on-jade · jade-on-mustard · mustard-on-jade (accents only, not body text) · guava as a badge on cream or white.
Forbidden: mustard-on-guava (vibrates) · jade-on-guava (muddy) · guava grounds · mustard ornaments on mustard · green-heavy ornaments on jade · any gradient.

---

## 3. Typography

| Family | File | Use |
| --- | --- | --- |
| **Dela Gothic One** | `fonts/DelaGothicOne-Regular.ttf` (also on Google Fonts) | The ONE display headline. Uppercase-only. Loud. |
| **Ygro Sans** Book 400 / Medium 500 / Bold 700 | `fonts/YgroSansBeta-*.ttf` | Everything else: headings, body, buttons, captions. |
| **Gulzar** 400 | `fonts/Gulzar-Regular.ttf` (OFL; also on Google Fonts) | The only Farsi face. Nastaliq, RTL, guava on light / mustard on jade, ~1.2× the Latin. No fallback — place as an image if it can't load. |

If Ygro Sans truly cannot be installed (some email clients), fall back to **Inter**, then **Manrope**. Never Arial, Helvetica, Roboto, or a serif. Dela Gothic One has no fallback — if it is unavailable, do not fake it with Impact/Anton; use Ygro Sans Bold at the same size and flag it.

### Rules
- **Exactly one Dela Gothic headline per composition.** Two stacked display headlines is the most common mistake. The second line of thought is Ygro Sans.
- Display headlines are ALL CAPS, line-height 0.92, letter-spacing −0.02em. Highlight one word by color — **mustard on jade, guava on cream** (mustard disappears on cream) — never by changing font.
- Headings H1–H4: Ygro Sans Bold, jade, line-height 1.1, letter-spacing −0.01em.
- Body: Ygro Sans Book, 16px / 1.5 on screen; 10–11pt in print. Sentence case.
- Buttons: Ygro Sans Bold 14px, Title Case ("Order Pickup").
- Eyebrows / badges: Ygro Sans Bold 11–12px, UPPERCASE, letter-spacing 0.12–0.16em.
- **Length-aware headline sizing** (1080px social): ≤4 words → 72px · 5–7 words → 56px · ≥8 words → 40px. Headlines never clip and never touch a logo or ornament.
- Pair English + Farsi when the moment is cultural, e.g. *No Ta'arof / بی‌تعارف*. Farsi is set in Gulzar, right-to-left, about 1.2× the English, guava on light grounds and mustard on jade.

### Scale (screen px)
Display hero 132 · Display 1 88 · Display 2 64 · H1 48 · H2 36 · H3 26 · H4 20 · Body-lg 18 · Body 16 · Body-sm 14 · Caption 12.

---

## 4. Logo

Three marks, in order of preference:

1. **Lockup** (mascot + wordmark) — `logos/logo-lockup.svg` (jade), `logos/logo-lockup-white.svg` (on jade), `logos/logo-lockup-alt.svg` (alt mascot pose). The default on anything that introduces the brand.
2. **Stacked wordmark** — `logos/wordmark-stacked-jade.png` / `-white.png` (transparent). Use when the mascot is already in the layout, or on the STAMP photo frame.
3. **Horizontal wordmark** — `logos/wordmark-horizontal-jade.png` / `-white.png`. Use as a **masthead** (top-left on social frames), in footers, narrow strips, email headers.
4. **Square logo** — `logos/logo-square.png`. Profile pictures and app icons only.

Rules: the wordmark comes in **jade, white and cream only — a gold/mustard logo is never allowed**, and never red/guava. Clear space = the width of the bird. Minimum lockup width 90px / 20mm. One logo per composition. Jade on light grounds, white or cream on jade. Never on mustard unless jade. Never recolor, outline, stretch, add a shadow, or place over a busy photo area without a 60% jade overlay behind it. Never typeset "KUKU" in any font *as the logo* — the word may appear inside headline copy.

---

## 5. Ornaments

KUKU's ornaments are simplified Safavid-era florals. They are **decoration, not icons** — never use one as a bullet, checkmark, or button glyph.

### The approved treatment
**Treatment A — single bleed (default, any piece with a photo or body copy).** One ornament, bottom-right (or top-right on the Contact Sheet), partially bled off the right edge, ~140px wide at 1080px, 0° rotation, native colors, 100% opacity. The parent clips it.

**Treatment B — diagonal pair (jade type-only compositions: a headline and nothing else).** Two *different* ornaments, top-right and bottom-left, each bled off its corner, roughly 25–28% of the canvas width. Used on the "Have you gone KUKU today?" composition. Never on a piece that also has a photo.

**Treatment C — the Ornament Grid (pattern).** A checker of brand-colour tiles, one ornament per tile, composed by six rules. Nine locked grids ship as PNGs in `grids/`; rules and inventory in `GRIDS.md`. The only context where ornaments sit side by side.

### Pairing table — which ornament on which ground

| Ground | Use | File |
| --- | --- | --- |
| Cream / white | `flower-1` (default), `tulip-mixed`, `rose` | `ornaments/ornament-flower-coral-mustard.png`, `ornaments/ornament-tulip-mixed.png`, `ornaments/icon-rose-mixed.png` |
| Jade | `flower-1` only | `ornaments/ornament-flower-coral-mustard.png` |
| Mustard | `tulip-mixed` or `rose` | `ornaments/ornament-tulip-mixed.png`, `ornaments/icon-rose-mixed.png` |

The flat single-color icons (`ornaments/icon-*.png`, `ornaments/svg/`) are for small accents — a corner of a card, a menu section divider — at 32–64px. Pick the color that contrasts the ground (mustard on jade, jade/coral on cream).

Never: recolor with filters · rotate more than 5° · reduce opacity · cluster three or more (outside a grid) · crop through the middle · tile as a repeating pattern behind type · use as a full-bleed wallpaper. The Ornament Grid is the one sanctioned pattern.

---

## 6. Stickers, mascot, shapes

**Stickers** (`stickers/`) are screen-print-style badges: "Have you gone KUKU", "Herb, spice & everything nice", the cartouche, the bird. One per piece, placed like a real sticker — a corner, overlapping an edge of a photo card, 0–3° rotation. On social and print collateral only; never in product UI.

**Mascot** (`mascots/`) is itself an ornament: one per piece, anchored to a corner or edge, jade poses on light grounds and white poses on jade. Never tiled, recolored, or shown twice. Give her a little room — she is the friendliest thing in the brand.

**Shapes** (`shapes/`: boteh, mihrab, quatrefoil, rosette) are white-on-transparent masks. Use one to cut a photo into a Persian cartouche instead of a rounded rectangle. In Canva: use the shape as a frame/mask. Never fake a cartouche with corner radius.

---

## 7. Photography

All photography lives in `photos/` and is real. See `photos/README.md` for a tagged index.

**Picker**
- Hero / appetite: `dish-tahchin-chicken`, `tahchin-closeup`, `dish-tahchin-stand`, `fesenjan`, `dish-beef-bowl`.
- Family / people / "who we are": `owners-portrait`, `team-counter-tulips`, `team-group-four`, `chef-samovar`.
- Energy / events / catering: `team-clapping`, `team-pass-duo`, `catering-table-chef`, `spread-mahicheh`, `tahchin-cups-candle`.
- Quiet / tea / dessert / Nowruz: `dish-chai`, `dish-sholeh-zard`, `mahicheh-tulips`.

**Rules**
- Portraits: anchor the crop 28% from the top so faces survive square and story crops.
- Food on the blue-and-yellow studio grounds reads best on cream pages and inside stamp-shadow cards; ambient catering shots read best full-bleed under a jade overlay.
- No filters, no vignette, no AI generation, no stock. If a photo you need doesn't exist, use a flat jade or mustard block — never a stand-in image.
- Text over a photo needs a 60% jade overlay or a cream protection band. Never text over an un-treated photo.

---

## 7b. Farsi — the "say it" pairing

Any dish or greeting may carry its Persian name, in this fixed shape: **English name** (Ygro Bold) → **Farsi** in **Gulzar** (`fonts/Gulzar-Regular.ttf`) at ~1.2× the English, guava on cream/white, mustard on jade, one line, right-to-left → **say it · tah-CHEEN** (stressed syllable bold) → optional one-line meaning. No fallback — if Gulzar can't load, place the Farsi as an image. Never Farsi in a Latin font, never Vazirmatn.

Gulzar has one weight. It reads heavy when set small, bolded, or in dark jade — so **never `font-weight` above 400, never synthetic bold**, size it ~1.2× the Latin (1.5–2× when it is the hero word), and set it in **guava** on light grounds (mustard on jade). Hairline-thin at display size is the look — see the Slushie poster and the menu.

Greetings: Nooshe jan نوش جان (may it feed your soul) · Mehmooni مهمونی (a gathering) · Befarmaeed بفرمایید (help yourself) · Bi ta'arof بی‌تعارف (no ta'arof).

## 7c. Packaging, menus, sub-brand, motion — the locked pieces

Finished, printer-approved work lives in `print/` and `menu/`. When you need a menu, a sleeve, a label or a reel sign-off, **start from these**, not from a template:
- **Menu** — `menu/menu-content.md` is the live copy and prices. The layout: jade wave band, name · Farsi · price rows with tabular numerals, V/VG dot markers, mustard protein stamp, catering footer. The wave edge belongs to menus only.
- **Catering band** — `print/band/`: faces, renders, README. Device to reuse: a **cream card inset on jade** (≥10 mm, 4 mm radius) with one ornament bled off its edge; the **host mascot** sits in a mustard mihrab niche; QR always on a cream tile with a mustard stamp shadow.
- **TOND** — `print/tond/`: the hot-sauce label. Same palette, Farsi leads, KUKU endorses in the jade band. Don't invent a second brand.
- **Motion** — garden already moving in the wind, one event, three display lines one beat apart, Farsi writes itself in. Export vertical at 2160×3840. Sprites and the master pattern tile are in `pattern/`.

## 7d. Web pages & slides (Nov 2026)

**Web** — kukucafe.com (the restaurant, order-first) and kuku.catering (catering, lead-first) are the reference for any page; they stay separate and link to each other. Shared parts: a jade hero with one Dela headline, a mustard pill button plus a text link, the **ratings row** (Google and Yelp's own logos from `web/`, score in mustard — keep the numbers current), the **stamped photo card** (22px radius, 12px mustard stamp), **"They said it"** (The Infatuation's line, then jade review cards with five mustard stars), the **"Gone KUKU yet?" marquee** on jade, and the **accent strip** — the Ornament Grid as one row (`grids/grid-strip*.png`). Never recolour or redraw a reviewer's logo. Prices are fine on the catering site; never on social.

**Slides (1920×1080)** — cream slides with jade titles and one guava accent word, or jade slides with white type and mustard numbers. The Ornament Grid runs down the left edge as a 154px spine (`pattern/spine-mascot-*.png`); content starts at 224px. Eyebrow: a mustard pill, uppercase, wide tracking. Photos and boxes: 3px jade keyline, 6px radius, 12px mustard stamp. Every number carries its source in the footer row, page number bottom-right.

## 8. Layout

- **Headline → one paragraph → one CTA. No more.** Secondary information goes in a caption or a second piece.
- **Safe zones (1080 social):** 64px inset all round · 128px masthead reserve at top (horizontal wordmark top-left) · 112px bottom reserve · ornament bottom-right inside the reserve.
- **Two-color blocking** beats boxes. Split the canvas; don't draw containers.
- Cards: white, 22px radius, soft shadow on web; **stamp shadow** (12–16px solid mustard offset on cream/jade, solid jade offset on mustard) on social and print.
- Pills (buttons, eyebrows) are flat — no shadow. Hard shadows are for rectangles.
- Borders are none or 1.5px solid jade. No gray hairlines.
- Let one cartouche or ornament break the grid into a margin. That's the only thing allowed to.
- 12-column grid on web; generous margins in print (minimum 0.5in).

---

## 9. Voice & copy

**Pillars:** Playful · Friendly · Witty · Authentic.
Write the way the Esfahani family talks at the counter. First person plural ("we", "our kitchen"); the reader is "you".

| Instead of | Write |
| --- | --- |
| Experience authentic Persian cuisine | Have you gone KUKU today? |
| Artisanal saffron rice cake | Tāhchīn — the crispy saffron rice cake Grandma would approve of |
| Elevate your next corporate event | Feeding the office? We'll bring the tāhchīn. |
| Our chef-curated menu | What we're KUKIN' up this week |
| Limited time offer! Don't miss out!! | Fesenjān is back. It won't be forever. |
| Discover the flavors of Persia | Persian made easy |
| Book now | Order Pickup |
| Delicious, mouth-watering dishes | Herb, spice & everything nice |

**Rules**
- Display headlines ALL CAPS (the font demands it). Body sentence case. Buttons Title Case.
- A pun lands once. Wit guides; it never lectures.
- Em dashes welcome. One exclamation point per piece, maximum.
- **No prices on social.** Prices live on menus and menu PDFs only.
- Emoji: never in product UI, menus, print. Sparingly on organic social captions only.
- Never commentary on Iranian politics or geopolitics — the cultural angle is food, family, humor, diaspora life.
- No "artisanal / curated / culinary experience / elevated" corporate-speak.

**Taglines:** Have you gone KUKU today? · Herb, spice & everything nice · We're KUKIN' up something good · Authentic Persian Taste · Persian made [easy / fresh / delicious] · No Ta'arof / بی‌تعارف

**Dish names** take macrons on first mention in body copy (Tāhchīn, Fesenjān, Māhīcheh, Mast-o-khiār, Ādasī, Sholeh zard); plain in headlines.

---

## 10. Surfaces — where to start

Every surface has a recipe in `RECIPES.md` and a fill-in master in `templates/`.

| Surface | Size | Ground | Start from |
| --- | --- | --- | --- |
| Instagram post — photo | 1080×1080 | cream | `templates/ig-plate.html` or `ig-window.html` |
| Instagram post — statement | 1080×1080 | jade | `templates/ig-composition.html` |
| Story / Reel cover | 1080×1920 | jade | `templates/story.html` |
| Banner / landscape | 1920×1080 | photo + jade | `templates/banner-strip.html` |
| Digital menu board | 1920×1080 | jade header + cream | `templates/menu-board.html` |
| Print flyer / poster | Letter (scale to 11×17, 18×24) | cream | `templates/flyer-letter.html` |
| Catering one-pager | Letter | cream | `templates/catering-onepager.html` |
| Email newsletter | 600 wide | cream, jade header | `templates/email-newsletter.html` |
| Slide deck | 1920×1080 | jade title, cream content, grid spine on the left | `templates/deck-title.html`, `deck-content.html` · `pattern/spine-*.png` · §7d |
| Web page | 1160 content width | cream, jade hero | kukucafe.com / kuku.catering · `web/` · §7d |
| Signage & banners | per printer | jade | `print/` dielines + banner PDFs |
| Pattern (packaging, walls, profile tiles, bands) | native PNG | tile checker | `grids/` + `GRIDS.md` · `pattern/kuku-pattern-tile.png` |
| Menu (print) | Letter, 2 sides | cream + jade wave | `menu/` + README → MENUS |
| Packaging (bento band, labels, stickers) | per dieline | jade, cream card | `print/band/`, `print/tond/` |
| Reel end frame | 1080×1920 | cream or jade | `pattern/` sprites · README → MOTION |

---

## 11. Hard NOs

Two display headlines · a typed "KUKU" standing in for the logo · gradients, grain, glass, glow · recolored, rotated, faded, or clustered ornaments · guava backgrounds · mustard-on-guava · stock or AI imagery · text over an untreated photo · prices on social · emoji in UI or print · political commentary · more than one logo, mascot, or sticker per piece · tilted decals · gray hairline dividers · a third color block.

---

## 12. Before you ship

Run `CHECKLIST.md`. If any line fails, it isn't KUKU yet.
