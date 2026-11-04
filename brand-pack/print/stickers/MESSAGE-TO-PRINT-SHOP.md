# KUKU — Kiss-Cut Sticker Sheet Order

## Copy-paste message for the print shop

---

Hi — I'd like to order kiss-cut sticker sheets. Details below.

**Product:** 8.5 × 11 in kiss-cut sticker sheet, white matte vinyl, permanent adhesive, on a single uncut backing (no back-slit) — each of the 11 stickers peels individually off the sheet.

**Print file:** `kuku-sheet-v2-FULL-600dpi.png` — 5100 × 6600 px = exactly 600 dpi at 8.5 × 11. Print edge-to-edge as laid out (the art already keeps a ≥ 0.25 in margin from sheet edges). File is RGB; please convert to CMYK at your RIP and match these brand colors against your proof:
- Jade green #17482D
- Mustard #E9AB0F
- Guava red #CD5647

**Kiss-cut paths (the important part):** one closed contour per sticker — 11 total. Every sticker has a white keyline border ≥ 0.09 in wide baked into the art; the cut path should follow the CENTER of that white keyline, tracing each sticker's exact silhouette (not rectangles, not simplified ovals). That gives ± 0.045 in of cut tolerance everywhere. Please auto-trace the contours from the artwork — the `individual/` folder has each sticker isolated at very high resolution (1,500–3,900 px each, on the brand's cream background so the white keylines read clearly). If you build the cutline as a vector layer, standard CutContour spot color (100% magenta, overprint) is fine — please send it back with the proof for approval.

- Cut depth: through vinyl + adhesive only; backing stays whole.
- Adjacent cut paths are ≥ 0.125 in apart everywhere in this layout.
- The four crosshair marks in the corners are registration marks on the backing, outside every cut path — keep or replace with your own system.

**Finish:** matte, no laminate (or quote optional 1-mil matte laminate applied before cutting).

**Quantity:** [FILL IN — e.g. 250 sheets]

**Proof:** please send a digital proof with cut lines shown before production.

---

## What's in this folder

| File | Purpose |
| --- | --- |
| `kuku-sheet-v2-FULL-600dpi.png` | The one required print file — full sheet, 600 dpi |
| `individual/01–11 *.png` | Each sticker isolated at 1,500–3,900 px (≈600–1200 dpi at print size), cream background — for cut-path tracing / repositioning |
| `MESSAGE-TO-PRINT-SHOP.md` | This file |

## Answers to "what format do they need?"

Most shops (Sticker Mule sheets, StickerApp, local sign/print shops) accept exactly this: **one full-sheet raster file at 300 dpi + auto-traced kiss-cut contours from the white borders.** You do NOT need separate files per sticker for a sheet product — the individual PNGs are included as a courtesy so their prepress can trace or nudge single stickers without asking you for anything.

Two things a shop might still ask for, and the answer:
1. **"Vector or PDF?"** — the art is raster-built (mascot illustrations are PNG sources), so a vector conversion isn't available; 600 dpi raster exceeds print standard (300 dpi) and prints clean at this size. If they insist on PDF, ask them to place this PNG on an 8.5 × 11 PDF page at 100% — or ask me and I'll package that.
2. **"Where are the cut lines?"** — their prepress traces the white keyline silhouettes (this is routine for kiss-cut work); the spec above gives them tolerance and spacing numbers.
