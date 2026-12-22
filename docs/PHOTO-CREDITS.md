# Photography ledger

Every photograph on the site is listed here with its source and licence **before** it is used.
Status "candidate" means the licence was read on the source page but the file has not been downloaded or used.
Licences were read on 2026-12-22 from the pages linked below. This is a record of what the pages state, not legal advice.

| # | Status | Subject | Author | Source page | Original file | Licence | Notes |
|---|--------|---------|--------|-------------|---------------|---------|-------|
| 1 | candidate | Stream across green fields, forested hill under low cloud, Thonikkadavu, Kozhikode, Kerala (2024-08-23). Landscape, 4032 x 3024. | Midhun P (https://wordpress.org/photos/author/midhun0928/) | https://wordpress.org/photos/photo/1456696531/ | https://pd.w.org/2024/07/145669653148d1b15.36565765.jpeg | CC0 (https://wordpress.org/photos/license/): any use, no attribution or payment; may not be claimed as one's own work | Clearest licence of the set. Not yet viewed full size: confirm grade and focal point. |
| 2 | candidate | Chembra Peak, Meppadi, Wayanad, Kerala; mist, forest, tea road (2024-02-28). Orientation and size not stated on the page. | Abin PP (https://unsplash.com/@abin_pp) | https://unsplash.com/photos/a-car-driving-down-a-road-surrounded-by-lush-green-bushes-piYsVv5lMBU | https://images.unsplash.com/photo-1709105134096-7f0ebf30a3b5 | Unsplash License (https://unsplash.com/license): free commercial use, attribution not required; cannot be used to build a competing image service | A vehicle is in the frame; check it suits the brand or crop it out. |
| 3 | candidate | Waterfall through lush forest, Kerala (2026-01-01). Orientation and size not stated on the page. | CARTIST SARVAM (https://unsplash.com/@cartist_sarvam) | https://unsplash.com/photos/waterfall-cascading-through-lush-green-forest-foliage-h_LFiX7CVqk | https://images.unsplash.com/photo-1767273133599-43e84ce85241 | Unsplash License | Possible portrait crop; confirm orientation. |
| 4 | candidate | "Rain": leafy branch in heavy rain, deep green close-up. 5568 x 3712 landscape. Location given only as India, not Kerala. | Sreenivas (https://unsplash.com/@sree97) | https://unsplash.com/photos/green-tree-with-water-droplets-CiMRu62g3dU | https://images.unsplash.com/photo-1601116780183-d2e80a0bd47f | Unsplash License | Found through the Unsplash connector; download recorded. Not verified as Kerala. Close-up, not a landscape. Not yet viewed. |
| 5 | candidate | "Foggy mountains after rain". 4000 x 6000 portrait. Location given only as India. | Abhinav (https://unsplash.com/@fujiguy_) | https://unsplash.com/photos/a-view-of-a-mountain-with-clouds-in-the-sky-9iiy7W9p658 | https://images.unsplash.com/photo-1688912424364-b4852f12e534 | Unsplash License | Portrait candidate for mobile. Listed average colour is very pale, so it may be too light for the deep grade. Not verified as Kerala. Not yet viewed. |
| 6 | candidate | Munnar tea gardens on the way to Top Station, Kerala. 2268 x 4032 portrait. | Manoj Baishya (https://unsplash.com/@manojbaishya) | https://unsplash.com/photos/a-green-valley-with-trees-tVvAQUZva9g | https://images.unsplash.com/photo-1658051161493-1d311c4c7b4d | Unsplash License | Verified Kerala, but tea gardens rather than monsoon forest. Not yet viewed. |

## Not yet found

- A dedicated portrait photograph for mobile that is verified licensed (candidate 3 may serve; unconfirmed).
- Reimei / Japan photography (Phase B).
- Product photography of the actual bottles (must come from you).

## Process for adding a photograph

1. Download the original from the source page, not a thumbnail.
2. Add its row here (author, page URL, file URL, licence) first.
3. `node scripts/make-hero-images.mjs <landscape-original> <portrait-original>` writes AVIF and WebP into `public/hero/`.
4. Set `HERO` in `lib/hero.ts` (focal points, sizes, credit).


## Selected for the Phase A hero (installed)

| Field | Value |
|---|---|
| Photograph | "Kerala Countryside in the Morning" (Unsplash id GfFsbhNOW5c) |
| Author | Hardik Monga |
| Source page | https://unsplash.com/photos/GfFsbhNOW5c |
| Original file | https://images.unsplash.com/photo-1679934409073-838c884261fb (6000x4000 original; 4000x2667 used as the master) |
| Licence | Unsplash Licence: free commercial use, no attribution required (credit kept here regardless) |
| Location | Titled and tagged Kerala by the author; the exact village is not stated |
| Edits | Tonal grade only (deeper midtones, reduced saturation, cooler cast). Mobile file is a 2:3 crop of the same graded master, so weather and grade match. No retouching, no added elements |
| Outputs | public/hero/hero-d-{1280,1920,2560} and hero-m-{640,960,1280}, AVIF and WebP |

Rejected after viewing: Midhun P (too bright and saturated), Abin PP, Abhinav, Manoj Baishya (pale or bright), Sreenivas "Rain" (mood is right but location is only "India", not verified as Kerala), CARTIST SARVAM (download corrupt, not reviewed).

## Selected for the Japan panel (installed)

| Field | Value |
|---|---|
| Photograph | "Torii gate and stairs in Japan" (Unsplash id A5GmtHW3O9k), mossy stone stairs, lanterns and torii in a cedar forest |
| Author | Samuel Berner |
| Source page | https://unsplash.com/photos/torii-gate-and-stairs-in-japan-A5GmtHW3O9k |
| Original file | https://images.unsplash.com/photo-1610338732118-09d3b6fd030c (6048x4024 original; 4000x2661 used as the master) |
| Licence | Unsplash Licence: free commercial use, no attribution required (credit kept here regardless) |
| Location | Japan (author-tagged); the shrine is not named. It is a shrine forest, not a Kyoto tea garden, so the page never claims it is one |
| Edits | Tonal grade toward indigo shadows, reduced saturation; mobile is a 2:3 crop of the same master |
| Outputs | public/places/japan-{d,m}-{w}, AVIF and WebP, loaded lazily below the hero |

## Product bottle images (Phase B)
The owner supplied two supplier catalogue renders (Glass Planet Pvt. Ltd., with the supplier banner) as SHAPE references only: a straight-sided jar with a flanged glass stopper for Keralam (Pulari) and a flat rounded flask with a cork for Japan (Reimei). Those supplier images are not used on the site.
`public/products/{pulari,reimei}-{600,900,1200}.{avif,webp}` are path-traced 3D renders (Blender Cycles) modelled from those two silhouettes, on a slate podium in front of the place photographs credited above, with the Milsen & Croft label. They are renders, not camera photographs, and are used only where the catalogue has no real photograph; any photograph uploaded in the admin media library replaces them automatically. Replace them with real photography of the filled bottles when available. Stock perfume photographs were rejected because they show other brands' bottles.
