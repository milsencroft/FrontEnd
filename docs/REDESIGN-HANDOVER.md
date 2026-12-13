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

## Wording and details (confirmed by the owner)
The existing site's wording and details are the approved ones and are reused verbatim: place lines, the Society text (six tiers, combined launch pool of 100 places, one membership per confirmed pre-order), notes and prices from the catalogue, the Philosophy text, and the Journal empty message. Nothing here changes pricing or notes.

## Assets still needed
Real photography for: home hero (a place, not a bottle), Keralam and Japan environments, Pulari and Reimei campaign images, Society, Journal. Current media come from the admin media slots; the films are large (3 to 15 MB) and should be compressed, with poster images set.

## Not done in this pass
Navigation restructure (Discover, Fragrances, The Society, Our Philosophy, Journal, Contact), page redesigns for product, philosophy, society and journal, page transitions, Lenis/GSAP, performance measurements on a real device.
