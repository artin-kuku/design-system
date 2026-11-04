# KUKU — The Ornament Grid (pattern)

KUKU's pattern is **a checker of brand-colour tiles with one ornament per tile**. It is not a repeating wallpaper, and it is the only place ornaments may sit next to each other. Ready-made PNGs of all nine locked grids are in `grids/` — **use those**. Build a new grid only when none of the nine fits, and then follow the six rules exactly.

## Where it goes
Brand-book spreads · packaging wraps · wall graphics · Instagram profile tiles · story and poster backgrounds · phone wallpapers · one-row accent bands in footers, email headers, packaging edges, receipts.

Never behind body copy. Never as a texture at reduced opacity. If type needs to sit on it, put the type on a solid jade or cream block that covers whole tiles.

## The nine locked grids (`grids/`)

| File | Tiles | Use |
| --- | --- | --- |
| `kuku-grid-original-4x3.png` | 4 × 3 | Brand book spreads, packaging, wall graphics |
| `kuku-grid-square-3x3.png` | 3 × 3 | Instagram posts, profile tiles |
| `kuku-grid-square-logo-3x3.png` | 3 × 3 | Profile tile with the wordmark at the centre |
| `kuku-grid-story-3x5.png` | 3 × 5 | Stories, posters, menu boards |
| `kuku-grid-phone-4x9.png` | 4 × 9 | Phone wallpaper, story background |
| `kuku-grid-strip-6x1.png` | 6 × 1 | Accent band |
| `kuku-grid-strip-logo-5-5x1.png` | 5 × 1 | Compact bands, email headers, receipts |
| `kuku-grid-strip-logo-7x1.png` | 7 × 1 | Packaging edges, email headers |
| `kuku-grid-strip-logo-wide-9x1.png` | 9 × 1 | Footer bands, wide banners |

Exported at 3000–7200px wide — large enough for print at 300dpi up to ~24in. Crop only along tile edges.

## The six rules

1. **Variety** — every ornament appears once per grid. Birds are capped at two. In a large grid an ornament never comes back within two tiles.
2. **Neighbours** — touching tiles, diagonals included, never share a family: stem · bird · bloom · radial · solid shape · paisley · frame · mascot · logo.
3. **Weight** — heavy solids (rosette, paisley, arch, saffron flower) never sit side by side. Light stems and birds space them out so the eye can rest.
4. **Direction** — stems, birds and the paisley face *into* the grid, or toward the logo. Where two sit on a line, mirror one so they face each other. **Mirroring is the only transform.** Never rotate, never crop.
5. **Colour** — the brand-book checker: white on one lattice; jade, mustard, isabelline and guava on the other. Gold (mustard) ornaments sit on jade. Mustard and guava tiles never touch. One mascot per grid — jade on light tiles, white on jade or guava.
6. **Contrast** — an ornament never shares a colour with its tile. Never guava-on-mustard. Never a jade-heavy ornament on guava. The wordmark tile is jade, white or cream — **never gold/mustard, never red/guava**.

## Tile inventory

| Family | Ornaments (file) | Weight |
| --- | --- | --- |
| Stem | Tulip stem `svg/icon-10.svg` · Rosebud vine `svg/icon-12.svg` · Flower vine `svg/icon-11.svg` · Blossom & leaf `svg/icon-09.svg` | light |
| Bird | Flying bird `svg/icon-16.svg` · Perched bird `svg/icon-14.svg` · Sparrow `svg/icon-13.svg` | light |
| Bloom | Tulip `ornament-tulip-mixed.png` · Mustard peony `icon-tulip-mustard.png` · Mustard lotus `icon-flower-coral.png` · Lotus scroll `icon-03.png` · Guava peony `ornament-flower-coral-mustard.png` (heavy) | medium |
| Radial | Saffron flower `ornament-flower-mustard-coral.png` · Guava flower `icon-flower-coral-alt.png` | heavy |
| Solid | Rosette `solid/shape-rosette-{guava,mustard,jade}.png` · Medallion `solid/shape-medallion-{jade,mustard}.png` · Arch `solid/shape-arch-{jade,mustard}.png` | heavy |
| Paisley | `svg/icon-17.svg` | heavy |
| Frame | Mihrab `svg/icon-15.svg` | medium |
| Mascot | `../mascots/mascot-*.png` (jade) · `mascot-white-0*.png` (on jade/guava) | medium |
| Logo | `../logos/wordmark-stacked-{jade,white,cream}.png` | medium |

Ornament fills ~66% of the tile width, centred; mascots ~76%; the wordmark ~54%. Tiles touch (no gutter). Tile colours: White `#FFFFFF` · Isabelline `#DDD3D2` · Jade `#17482D` · Mustard `#E9AB0F` · Guava `#CD5647` (cream `#F7F1EA` only as a gutter).

## In Canva
Upload the `grids/` PNGs to the Brand Kit → *Patterns* folder. Place, then crop along tile edges only. Do not recolour, rotate, or set transparency. For a band, use a strip file at full width and let it bleed off both sides.

## In Claude / AI tools
Attach the grid PNG you need and say "place this file at full width; do not redraw it." If you need a size that doesn't exist, paste the six rules and the tile inventory and ask for a tile plan first (ornament + colour per cell), check it against the rules, then have it render.
