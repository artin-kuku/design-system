# Using the KUKU Brand Pack with Claude (or any AI)

The AI has never seen KUKU. Everything it knows comes from what you paste and attach. Three habits make the difference between generic and on-brand:

1. **Paste the brief, don't summarize it.** Paste the full text of `KUKU-BRAND.md` plus the one section of `RECIPES.md` for your surface.
2. **Attach the real files.** Logo, the photo you want, the ornament for your ground. The AI must *place* them, never draw them. If you can't attach, name the exact file paths and say "leave an image placeholder of this exact size."
3. **Ask it to run the checklist.** Paste `CHECKLIST.md` and ask for a line-by-line pass/fail on its own output. It will catch its own second headline.

## Copy-paste prompt

```
You are designing for KUKU, a Persian counter & grill. Below is the brand brief, then the recipe for the piece I need, then the checklist. Follow the brief literally. Place the attached asset files — never redraw, retype, recolor, or regenerate a logo, ornament, mascot, or photo. Output a single self-contained HTML file at the exact native size in the recipe, with fonts loaded from Google Fonts (Dela Gothic One, Inter as the Ygro Sans stand-in — and tell me where you substituted). After the file, run the checklist against your own output and fix anything that fails before answering.

PIECE I NEED: [e.g. Instagram PLATE post for Fesenjān — caption "Fesenjān · Pomegranate-walnut stew, back for the season"]

=== BRAND BRIEF ===
[paste KUKU-BRAND.md]

=== RECIPE ===
[paste the matching section of RECIPES.md]

=== CHECKLIST ===
[paste CHECKLIST.md]
```

Attach: the logo file for your ground (`logos/wordmark-horizontal-jade.png` on cream, `-white.png` on jade), the photo from `photos/`, and the ornament from the pairing table in §5 of the brief.

## Getting copy, not design

Paste only §1 and §9 of `KUKU-BRAND.md`. Ask for 5 options. Reject anything with two puns, an exclamation point you didn't ask for, or the word "experience".

## Getting a full set (e.g. a week of posts)

Paste the brief once, then ask for one piece at a time. Models drift after 2–3 pieces in one answer — the third post grows a second headline and a gradient.

## If the output is close but off

The most common fixes, in order:
- "Make jade at least half the composition."
- "There are two display headlines. Keep the first; set the second in Ygro Sans/Inter Bold at 26px."
- "The ornament must be one file, bottom-right, bled off the right edge, no rotation, full opacity."
- "Remove the gradient / shadow / glow. KUKU is flat color."
- "Replace the typed KUKU with the attached wordmark file."
- "No prices on social."

## Claude Design / Figma Make users

Attach the full design system instead: the GitHub repo `artin-kuku/design-system` or the `figma-make-kit`. It carries tokens, React components, and the frame system so the model builds with real parts.
