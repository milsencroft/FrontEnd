# Phase E: mobile audit

Audited every public route (/, /shop, /shop/[code], /collections, /launch, /society, /journal, /philosophy, /cart, /contact, /faq, /find, /legal/privacy, /account) at 280 (folded cover), 344, 390, 430 wide and 844x390 landscape, with a script that reports any visible element past the screen edge (the page hides horizontal overflow, so the document width alone is not a valid check), controls under 44px tall, and console errors.

## Found and fixed
- Society page overflowed at 344 wide (grid column sized by content) and the certificate rows at 280: grid track `minmax(0,1fr)`; certificate rows stack under 360px.
- Hero "Scroll" link was 1px wide on phones: now at least 44x44.
- Shop product-name links were 33px tall and product breadcrumb links 19px tall: now at least 44px tall.

## Left as is
- Checkbox and radio inputs are 20px, inside labels that are 44-48px tall; the label is the tap target.
- Short footer and nav words (e.g. "FAQ", "Cart") are 44px tall but narrower than 44px wide; spacing between them keeps them separate.

## Result
No overflow, no console errors at any width above. Foldable: `hinge-safe` rule already uses `viewport-segment` where supported; not testable in this environment (no folding emulator), so it is unverified.
