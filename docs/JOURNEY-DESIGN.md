# Journey: storefront redesign (design doc)

Owner brief (2026-12-23): rebuild the full website UI and experience from scratch; not a regular website, a proper ecommerce site with the house's ideology and structure, but a completely new experience. Owner picks: concept "Journey"; storefront first, then the rest; keep approved wording, backend, API and rules; start fresh on look.

## Idea
The site is a journey between two places, Keralam and Japan. The page travels: scrolling carries you from monsoon palms to the indigo torii, and the interface, product and copy change with the place. Shop pages are destinations you arrive at, not product grids.

## Parts (this pass: storefront)
- Shell: new header (Menu, logo, Cart) with a full-screen route menu that shows both places; new footer.
- Home: hero with live local times for Keralam and Japan; the "Journey" stage, a pinned scroll-driven chapter where the photograph, colour, bottle and copy cross-fade from Pulari to Reimei with a route rail showing progress; then the approved story, Limited, Society (parchment cards), Stories, closing.
- Shop: two destination panels (Keralam, Japan) that expand on hover and filter the collection; product plates below with search, sort and stock filters.
- Product: place photograph scene, bottle plate, and a parchment "ticket" holding size, price, quantity and add to cart.
- Cart and Launch: parchment ticket styling; all logic unchanged.

## Kept as is
Backend, API client, cart, checkout, payments, launch reservation flow, admin, approved wording, brand tokens (CLAUDE.md palette, Cormorant Garamond and Jost), licensed photography, prefers-reduced-motion handling (the Journey stage is replaced by the plain stacked places section), 44px touch targets, no horizontal overflow.

## Not in this pass
Society, Journal, Philosophy, Collections, Find, Contact, Account, legal pages (next pass, after review).

## Calls I made (owner can overrule)
- Brand palette and fonts kept because CLAUDE.md fixes them, even though "start fresh" was also ticked.
- Local clocks use the browser's Intl time zones (Asia/Kolkata, Asia/Tokyo); no invented facts.
- No new copy beyond labels already used on the site.
