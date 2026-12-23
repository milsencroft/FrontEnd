# Phase D: homepage refinement (audit and changes)

## Audit (baseline at Development 95f715d)
- Full-bleed photographs met as hard-edged blocks (hero, Japan panel, the two place sections), with large empty dark gaps around the text-only sections.
- The home page Society cards were dark and faint, unlike the parchment cards on the Society page, and the same tier list was coded twice.
- Product images sat in plain rectangles with no framing or depth.
- Only the place sections moved; the hero and Japan photographs were static.
- On phones the closing section was wider than the screen and clipped (newsletter form grid track). The page hides horizontal overflow, so the old check missed it.

## Changes
- Photographs fade into the page colour (`.seam-t` / `.seam-b`, using the `--page-bg` token); place sections are taller on desktop.
- Product images sit on an offset brass-hairline plate that rises into view on scroll (CSS scroll timeline, off for reduced motion).
- Hero and Japan photographs drift slowly (same `place-drift` as the place sections, off for reduced motion).
- Intro and "It begins with a place" headings are larger, each with a short brass rule.
- Home Society section now reuses `TierList` (parchment cards, h3 headings via a new optional `level` prop; default unchanged, Society page untouched).
- Newsletter form: grid track `minmax(0,1fr)` and `min-w-0` inputs; fixes the mobile overflow here and in the footer.

## Not changed
Copy, Society and Journal pages, product data, prices, backend calls, and the photographs themselves (existing licensed Unsplash photographs, see PHOTO-CREDITS.md).
