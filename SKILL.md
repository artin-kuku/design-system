---
name: kuku-design
description: Use this skill to generate well-branded interfaces and assets for KUKU (Persian Counter & Grill, Inglewood, CA), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out of `assets/` and create static HTML files for the user to view. The brand has a custom mascot, custom wordmark, and a library of Persian ornament PNGs — always reference these files; never redraw them in SVG or generate AI imagery.

If working on production code, copy assets and read the rules here to become an expert in designing with this brand. Token source-of-truth is `src/tokens.css`.

Key constraints to enforce:
- Jade `#17482D` is the dominant color (~50% of every composition). Mustard `#E9AB0F` is the accent; guava is a spice, never a ground.
- One Dela Gothic display headline per composition. Body type is Ygro Sans (or Inter fallback). Accent word: mustard on jade, guava on cream.
- One ornament, bottom-right, bled off the right edge, 0° rotation, native colors, full opacity — `flower-1` on cream/jade, `tulip-mixed`/`rose` on mustard. (Jade type-only pieces may use the diagonal pair instead.)
- Farsi pairs with every dish/greeting: Gulzar, guava (mustard on jade), ~1.2× the Latin, plus a "say it" pronunciation line. Never Farsi in a Latin fallback.
- Menus: jade wave band, name · Farsi · price rows, V/VG dot markers, catering footer. Packaging: cream card inset on jade, one bled ornament. TOND = sub-brand, same palette, Farsi leads. Motion: garden alive in the wind, one event, type one beat apart (see GUIDELINES.md sections).
- Pattern = the Ornament Grid (`OrnamentGrid` component, 9 locked presets, six rules in GUIDELINES.md → Ornament grid). Never tile ornaments any other way; never a repeating wallpaper.
- Social frames: 64px safe inset, 128px masthead reserve (horizontal wordmark top-left), 112px bottom reserve. Pick from the 5 frames in `src/frames.js`.
- Photos come from `assets/photos/` (26 real shots, tagged in `brand-pack/photos/README.md`). Portrait crops anchor 28% from top. Never stock or AI imagery.
- Never recolor, distort, or rotate the logo or brand ornaments. Never typeset "KUKU" as the logo.
- No prices on social. No emoji in product UI. No gradients, grain, or glass.
- No commentary on Iranian politics or geopolitics — the brand's cultural angle is counter-narrative, food/family/humor only.

For the portable version of these rules (Canva, AI chat, other teams) read `brand-pack/KUKU-BRAND.md`, `brand-pack/RECIPES.md`, and `brand-pack/CHECKLIST.md`.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
