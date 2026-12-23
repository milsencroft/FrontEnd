# Phase F: QA results (Development at 8f07787 plus the two fixes in this branch)

Run against a production build (`next start`) with the catalogue and other `rpc` calls mocked, because the sandbox cannot reach Supabase. Results therefore cover layout, accessibility and routing, not live data, auth, payments or the backend.

## Checks and results
- Typecheck clean; 39 of 39 tests pass; production build succeeds.
- axe-core (WCAG 2 A/AA, 2.1 AA, best practice) on 14 routes at 1536 and 390 wide. Found two minor issues, both fixed here: heading order on /society (certificate title was an h3 before the tier h2s; now a styled paragraph) and no h1 on the signed-out gate (now a screen-reader-only "Sign in" h1, no visual change). Re-run after the fix: zero violations.
- 22 routes and files return the expected status (unknown path returns 404; sitemap, robots and manifest return 200).
- With reduced motion on, no infinite animations run on the home page.
- The first 22 keyboard tab stops on the home page all show a visible focus indicator.
- No image lacks an alt attribute on the home page.
- No hard-coded colours in components (one `themeColor` value in `app/layout.tsx` viewport metadata, which cannot use a CSS token), no direct table access from the frontend, no secrets in the repo; `.env.example` is public values only.

## Not covered (needs the live environment or the owner)
- Real data: Google sign-in, checkout, Razorpay, reservation countdown, admin permissions, Society numbers, draft and archived content staying hidden. The existing tests cover checkout, launch states and admin permission gates at unit level only.
- Real device checks: iOS Safari, Android Chrome, foldable hinge behaviour.
- Performance in the field (only local loads were measured).
- Cloudflare preview build failure (see CLOUDFLARE-BUILDS.md).
