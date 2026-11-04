# KUKU — Recipes by surface

Each recipe is a build order. Follow it top to bottom and you will land on-brand. Sizes are px at native size unless noted. Masters for every recipe are in `templates/`.

Shared vocabulary:
- **Masthead** — horizontal wordmark, top-left, inside a 128px top reserve (social) / 0.75in (print).
- **Ornament BR** — Treatment A: one ground-matched ornament, bottom-right, bled ~36px off the right edge, 140px wide at 1080.
- **Stamp card** — a photo rectangle with a solid offset shadow: 12–16px mustard on cream/jade, jade on mustard. Radius 0–8px. No soft shadow.
- **Eyebrow** — flat mustard pill, Ygro Bold 20px UPPERCASE 0.16em tracking, jade text. On mustard grounds invert (jade pill, mustard text).
- **CTA** — pill button: jade fill / white text on light grounds; mustard fill / jade text on jade.

---

## 1. Instagram post — 1080×1080

Three approved frames. Pick by what you have.

### 1a. PLATE — one dish, one caption (`templates/ig-plate.html`)
Ground cream. Masthead. Stamp card photo (mustard shadow 12px) filling the body between masthead and bottom reserve, 64px side margins. Caption on **one baseline** in the bottom reserve: dish name Ygro Bold 30px jade · " · " · one-line descriptor Ygro Book 30px muted. Ornament BR (`flower-1`). No eyebrow, no CTA, **no price**.

### 1b. WINDOW — photo + headline (`templates/ig-window.html`)
Ground cream (or jade for high contrast). Masthead. Stamp card photo (16px) top ~55% of body. Below: Dela Gothic headline per length rule (one word guava on cream, mustard on jade), then optional ONE line of Ygro Book 26px. Ornament BR. No eyebrow pill. No price.

### 1c. COMPOSITION — statement, no photo (`templates/ig-composition.html`)
Ground jade. Dela Gothic headline 150px centered, white, one word mustard ("Have you gone **KUKU** today?"). Treatment B ornaments: `flower-1` top-right (~300px, bled), `tulip-mixed` bottom-left (~280px, bled). Small mustard pill bottom-right for a date or tagline. No logo needed if "KUKU" is in the headline — otherwise masthead white.

**Caption copy:** one line of voice, one Farsi pairing if cultural, 3–5 hashtags max. No price.

---

## 1d. Dish-launch carousel — 1080×1350 (reference: `examples/social/bulgogi-*.png`)
Five slides, same skeleton: jade block over cream or mustard with the seam at ~62% · eyebrow TL (0.16em caps, mustard on jade / jade on cream) · wordmark TR (white on jade, jade on cream) · 48px margins. **Hook**: Dela dish headline with one accent word, script badges, photo cut-out straddling the seam, mascot BR. **Reveal**: two-line Dela claim + one sentence. **Each half**: the word huge in its own script (Farsi in Gulzar 400, Hangul in a plain grotesk), Dela translation, one paragraph. **Why we made it**: ONLY IN LA. + both scripts on mustard. No price anywhere.

## 1e. Drink poster — 2:3 (reference: `examples/social/poster-slushie-*.png`)
Two Dela lines (product jade, format guava) · Ygro Bold subline with a swoosh · hero Farsi in Gulzar 400 guava at 2× · *say it ·* and *means ·* lines · one jade shape (mihrab arch or diagonal) with a mustard keyline behind the glass · lotus TR · claims BL · wordmark white BR.

## 2. Story / Reel cover — 1080×1920 (`templates/story.html`)
Ground jade. Keep 250px top and 300px bottom clear of anything important (platform UI). Masthead white at y=250. Photo in a stamp card (mustard 16px) from y≈360 to y≈1150, 64px margins. Below: eyebrow (mustard pill) → Dela Gothic headline 64px white (max 3 lines), one word mustard → one line Ygro Book 30px white → CTA mustard pill "Order Pickup". Ornament BR `flower-1` at y≈1620 (inside the bottom reserve but above platform chrome). Optional mascot white pose bottom-left at 200px if there's no ornament conflict.

---

## 3. Banner / landscape — 1920×1080 (`templates/banner-strip.html`)
Two zones. Photo full-bleed top 720px (under a 60% jade overlay if text sits on it — it shouldn't). Bottom 360px solid jade (or mustard for a promo): eyebrow → Dela Gothic headline 96px white (jade on mustard) left-aligned at 96px inset → horizontal wordmark white right-aligned. Ornament `flower-1` bled off the right edge of the jade block (on mustard use `tulip-mixed`). Variants: block on top, or block as a 640px left column.

---

## 4. Digital menu board — 1920×1080 (`templates/menu-board.html`)
Header jade, 200px: horizontal wordmark white left, Dela Gothic section name 72px white right ("BOWLS & WRAPS"). Body cream in 3 columns of 520px: each item = Ygro Bold 32px jade name · Ygro Book 22px muted descriptor (one line) · price Ygro Bold 32px jade right-aligned. Dietary badges: 12px uppercase pills (guava "Spicy", jade "Vegan"). One small flat icon ornament (mustard `icon-tulip-mustard.png`, 48px) at the top of each column. Ornament BR `flower-1` in the footer band. Prices allowed here.

---

## 5. Print flyer / poster — Letter, scales to 11×17, 18×24 (`templates/flyer-letter.html`)
Ground cream, 0.5in margins, 0.125in bleed. Masthead jade top-left. Dela Gothic headline 64px at Letter-screen scale (2 lines), jade, one word guava. Photo in a stamp card (mustard) occupying the middle third. Ygro Book body, 2–3 sentences, 12pt. Footer strip jade, full width: address · hours · "Order at [website]" in Ygro Bold 11pt white. Ornament `flower-1` bled off the right edge above the footer. One sticker allowed overlapping the photo card corner. Print at 300dpi; outline fonts.

---

## 6. Catering one-pager — Letter (`templates/catering-onepager.html`)
Ground cream. Masthead. Eyebrow "CATERING" → Dela Gothic headline 64pt-equivalent ("FEEDING THE OFFICE? WE'LL BRING THE TĀHCHĪN.") → one lead sentence Ygro Book 13pt. Photo strip: three photos in stamp cards (`spread-mahicheh`, `tahchin-cups-candle`, `catering-table-chef`). Three package columns: Ygro Bold 16pt package name · 10pt list of what's included · serves N. Prices allowed (it's a menu). Bottom jade band: how to order, lead time, phone/email, horizontal wordmark white. Ornament `flower-1` BR.

---

## 7. Email newsletter — 600px wide (`templates/email-newsletter.html`)
Single column, table-safe. Header jade 120px with horizontal wordmark white. Hero photo 600×400 full-width. Body on cream: eyebrow → Dela Gothic headline 40px jade (Ygro Bold 32px if the client can't load web fonts — flag it) → Ygro Book 16px paragraph → one jade pill CTA. Ornament: skip (email clients crop); use a flat mustard icon ornament 40px as a section divider instead. Footer jade: address, hours, unsubscribe. Fonts: link Dela Gothic One from Google Fonts; Ygro falls back to Inter → Arial is forbidden, so specify `Inter, Manrope, sans-serif`.

---

## 8. Slide deck — 1920×1080
**Title slide** (`templates/deck-title.html`): ground jade. Lockup white top-left 320px wide. Dela Gothic 120px white, one word mustard, bottom-left aligned at 96px inset, max 2 lines. Ornament `flower-1` top-right bled. Date/presenter Ygro Book 28px white.
**Content slide** (`templates/deck-content.html`): ground cream. Ygro Bold 56px jade title (NOT Dela Gothic — the display face is for the title slide and section dividers only). Body Ygro Book 32px ink, max 5 lines or 3 bullets. Photo in stamp card right half when present. Footer: horizontal wordmark jade 120px bottom-left, slide number 20px muted bottom-right. No ornament on content slides — the stamp card carries the brand.
**Section divider**: jade or mustard ground, one Dela Gothic line, ornament per ground.
Text never below 24px. One idea per slide.

---

## 9. Signage & banners
Use the printer-ready files in `print/`: `standing-signage.svg` (A-frame), `packaging-sleeve.svg`, `paper-bag.svg`, and the three 4×6ft banner PDFs (GONE KUKU, Tagline, Pattern). New signage follows Recipe 3 (banner) at the printer's dimensions: jade ground, one Dela Gothic line, lockup white, ornament bled off the right edge, minimum text height 2in at 10ft viewing distance.
