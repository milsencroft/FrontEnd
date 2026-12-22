# Home hero: photography specification

Status: **open. No photograph is installed.** `HERO` in `lib/hero.ts` is null, so the hero is plain Noir over the site film.
Candidates and licences are in `docs/PHOTO-CREDITS.md`.

## Subject (both files)
- Authentic Keralam monsoon: wet forest foliage, mist, rain-dark stone or earth, deep botanical green.
- Real place, real light. No people, vehicles, buildings, signage, text, logos or watermarks.
- Natural cinematic grade: muted, slightly desaturated greens, deep shadows, soft highlights.
  No HDR look, no oversaturated or neon green, no added glow or lens-flare effects.

## Desktop file (landscape)
- Original at least 3000 px wide, 3:2 or 16:9. Output widths 1280, 1920, 2560.
- Composition: the left ~55% is quiet and darker (the headline sits there); the visual interest sits right of centre.
- Focal point stored in `lib/hero.ts` as an object-position, for example "70% 50%".
- Must stay clean cropped at 1536x960 and 1920x1080.

## Mobile file (portrait, a separate photograph or a deliberate crop)
- Original at least 1500 px wide, about 2:3. Output widths 640, 960, 1280.
- The upper half carries the subject; the lower ~45% is quiet because the headline, button and place strip sit there.
- Must stay clean at 390x844 and 430x932 without awkward cropping.

## Both files must match
- Same weather, hour and colour grade, so the two read as one campaign.

## Licence rules
- Only CC0, Unsplash Licence, Pexels Licence, or Wikimedia Commons files whose commercial use is stated on the file page.
- Record author, page URL, file URL and licence in `PHOTO-CREDITS.md` before use.
- Anything unverifiable is not used.

## Performance budget (to be measured on the real files)
- Hero image eager, `fetchpriority=high`, explicit dimensions. Target AVIF under about 250 KB at 1920 wide and under about 150 KB at 960 wide for mobile.
- Largest Contentful Paint under 2.5 s on a mid-range phone over 4G. Not yet measured: no real file.

## Acceptance
1. Four real screenshots: 1536x960, 1920x1080, 390x844, 430x932. No synthetic images.
2. Composition reviewed against this brief.
3. Performance measured and recorded here.
4. Approved by the owner before any merge or deploy.


## Status (Phase A)
- Installed: Hardik Monga, Kerala morning mist (see PHOTO-CREDITS.md). Same graded master for desktop and mobile.
- Measured locally (production build, headless Chromium, mocked backend): hero-d-1920.avif 139 KB, hero-m-960.avif 83 KB, hero-d-2560.avif 232 KB. LCP 384-676 ms desktop, 240-340 ms mobile on localhost; this is not a field measurement and must be repeated on the deployed site.
- Awaiting owner approval before any merge or deploy.
