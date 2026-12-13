# Homepage redesign: handover (branch `redesign/flagship`)

Status: homepage rebuilt, **not released**. Open as a pull request for review; nothing has been merged to `master`.

## What changed
Home (`app/page.tsx`) is now eight calm sections in normal page flow (no pinned or scroll-hijacked sections):
1. Hero: "A sense of place. A lasting impression." over the site film.
2. "Every fragrance begins somewhere."
3. "Two places. Two expressions." Pulari (Keralam) and Reimei (Japan), each in its own colour, with the Spray / dry-down interaction.
4. "It begins with a place."
5. "Made in small numbers." Numbered batch shown only while the backend reports a live launch.
6. "Kept for the Society." Six circles as collector cards.
7. "Stories from places." Real journal entries only; plain message when none are published.
8. Closing with newsletter (footer copy is hidden on the home page).

Files: `components/home/flagship/*`, `components/FooterNewsletter.tsx`, `NewsletterForm` (dark variant). The old home sections (PlaceHero, Journey, Chapters, PlaceTide, Lantern, SocietyTrack, Marquee) are untouched and unused on home.

## Data rules kept
Notes, prices, photos and availability come from the catalogue and launch state. No invented ingredients, prices, counts, reviews or articles.

## To confirm (not decided by this change)
- **Society limits.** The business plan discusses six circles with 100 members each; the live site describes one combined pool of 100 places per launch. The backend already stores per-circle caps (editable by the Super Admin, default 100) and a separate 100-place launch pool. The home page states neither number. Confirm which wording to publish.
- **Pricing.** The brief lists planned prices (999 / 1,499 / 1,899). The site shows whatever the catalogue holds; prices were not changed.
- **Pulari notes.** The brief mentions geosmin, violet leaf, calamansi, lotus, vetiver. The site shows the notes stored in the catalogue (Petrichor, Malabar Lime, Green Apple, and so on). Confirm which is the approved formulation.
- Product names in the catalogue may read "Pulari Fresh" / "Reimei Fresh".

## Assets still needed
Real photography for: home hero (a place, not a bottle), Keralam and Japan environments, Pulari and Reimei campaign images, Society, Journal. Current media come from the admin media slots; the films are large (3 to 15 MB) and should be compressed, with poster images set.

## Not done in this pass
Navigation restructure (Discover, Fragrances, The Society, Our Philosophy, Journal, Contact), page redesigns for product, philosophy, society and journal, page transitions, Lenis/GSAP, performance measurements on a real device.
