# KUKU in Canva (Pro / Teams)

Two steps: set up the Brand Kit once, then work only from the templates. Never start from a blank Canva design or a Canva stock template — that's where off-brand work comes from.

## 0. The design system is already in Canva

Folder **KUKU Design System** — https://www.canva.com/folder/FAHcMHD7-I0 (Nov 2026). Everything from this pack is uploaded and sorted, so you can drag straight from it:

01 Logos & wordmarks · 02 Mascots · 03 Ornaments · 04 Solid shapes (incl. cartouche masks) · 05 Stickers (sheet v2 + protein rounds) · 06 Ornament Grid & pattern (all nine grid presets, the slide spines, pattern tile, vine band) · 07 Photos · 08 Web (header wordmark, 320px ornaments, accent-strip ornaments, reviewer logos) · **KUKU Brand Brief** (this pack's `KUKU-BRAND.md` as a Canva doc).

What the folder can't hold: brand colours, fonts and text styles live in the Brand Kit — do step 1 once.

## 1. Brand Kit (one time, ~10 min)

Canva → **Brand** → **Brand Kit** → New kit "KUKU".

**Colors** — paste from `tokens/canva-brand-kit.txt`. Two palettes: *KUKU Core* (Jade, Mustard, Cream, White) and *KUKU Accents*. Name each swatch — people pick by name.

**Fonts** — Brand Kit → Fonts → *Upload a font*. Upload all five files from `fonts/`:
- `DelaGothicOne-Regular.ttf` → set as **Heading**
- `YgroSansBeta-Bold.ttf` → **Subheading**
- `YgroSansBeta-Book.ttf` → **Body**
- `YgroSansBeta-Medium.ttf` (extra)
- `Gulzar-Regular.ttf` → **Farsi** (the only Farsi face; never bold it)
Then set the Brand Kit text styles per `canva-brand-kit.txt` (Heading ALL CAPS, letter spacing −2, line height 0.92).

**Logos** — upload the eight files listed in `canva-brand-kit.txt` from `logos/`. Canva will offer them in every design's Brand tab.

**Brand Kit → Uploads folders** — create folders *Ornaments*, *Stickers*, *Mascots*, *Shapes*, *Photos* and upload the matching pack folders. Keep file names; the brief refers to them.

**Brand controls** (Teams admin): turn on *Brand Kit colors only* and *Brand Kit fonts only*. That single switch prevents most mistakes.

## 2. Templates

Each master was imported directly into Canva. **Open → File → Make a copy** (or Share → Template link, then *Use template*) — never edit the originals.

| Surface | Canva | Recipe |
| --- | --- | --- |
| Instagram — Plate (photo + caption) | https://www.canva.com/d/7dLk1w43b8KJgAL | §1a |
| Instagram — Window (photo + headline) | https://www.canva.com/d/_RRd91KbIVdvK0R | §1b |
| Instagram — Composition (statement) | https://www.canva.com/d/lP3dCaUTKZBQ01o | §1c |
| Story 1080×1920 | https://www.canva.com/d/p2AKD8-Zf1vpTzi | §2 |
| Banner 1920×1080 | https://www.canva.com/d/jnz9mPjS4aI-Q1w | §3 |
| Menu board 1920×1080 | https://www.canva.com/d/iJ6jnvcRtfAfp28 | §4 |
| Flyer — Letter | https://www.canva.com/d/gbTNjKpQ6kr754o | §5 |
| Catering one-pager — Letter | https://www.canva.com/d/GrjKIXuNb6pEAWJ | §6 |
| Deck — title slide | https://www.canva.com/d/JQc_3JS5D0tXtjg | §8 |
| Deck — content slide | https://www.canva.com/d/8ujCA3YhsbRsg9j | §8 |

Email: build in your email tool from `templates/email-newsletter.html`; Canva's email export isn't reliable for custom fonts.

**After import, check fonts once.** The import maps text to the nearest available font. Select each text box and re-assign from the Brand Kit: headline → Dela Gothic One, everything else → Ygro Sans. Save the corrected file as the team template (Share → *Publish as Brand Template*). Do this once per template; copies inherit it.

**Images import as placed photos.** Click a photo → *Replace* to swap with another from the Photos upload folder. Keep the frame; don't resize it.

## 3. Working rules inside Canva

- Change only: the photo, the words, the date. Don't move the masthead logo, the ornament, or resize the safe margins.
- Headline length rule (1080 canvas): ≤4 words 72 · 5–7 words 56 · ≥8 words 40. If it needs a third line, cut words.
- One accent word: Mustard on jade, Guava on cream. Select the word → color from Brand Kit.
- Effects panel: **nothing**. No shadow, glow, outline, curve, or lift on text or images. The only shadow is the solid mustard offset already in the template — it's a rectangle, leave it.
- Elements panel: don't. Every ornament, sticker, and shape you need is in Uploads. No Canva graphics, lines, or icons.
- Photos: Replace only from the Photos folder. No Canva stock, no filters, no "Magic" edits beyond background removal on a mascot.
- Export: PNG at 1× for social (Canva's default size is right). PDF Print with crop marks and bleed for flyers; ask Canva to *Flatten PDF* so fonts travel.
- Before sharing, run `CHECKLIST.md`.

## 4. Making something there's no template for

Duplicate the closest template and keep its skeleton (masthead, ornament, margins). Then build with the recipe from `RECIPES.md`. If you're unsure, send the draft with the checklist filled in.
