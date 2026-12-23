# Cloudflare Workers Builds: failing checks on non-production branches

Written 2026-12-23. This records what is known and what is not.

## Observation
- The check "Workers Builds: frontend" fails on every commit built from `Development` and feature branches (PRs #177, #178, #179, #180 and older, back to at least 2026-12-13).
- It succeeds on the merge commits on `master` (the production branch), e.g. 0fd463a (PR #176), 269177c, 0883514, 336c48e.
- Development commit 1f7d57a failed, and the `master` merge of the same code (0fd463a) succeeded. So the failure follows the branch type, not the code.

## Ruled out locally
- `next build`, `opennextjs-cloudflare build` and `tsc` all succeed on this code.
- `next build` also succeeds with no `NEXT_PUBLIC_*` environment variables set (`.env.production` is committed with public values only).

## Not known
The build log is only visible in the Cloudflare dashboard (the check's details link). It could not be read from the development environment, so the exact error line is unconfirmed.

## Most likely cause (unconfirmed)
Non-production branches use the Worker's separate "preview" build settings (Settings > Builds > Previews). Those settings (build command, preview command, environment variables) are configured independently of production and were probably never set up for this OpenNext project. The repo's `wrangler.jsonc` expects `.open-next/worker.js`, which only exists after `opennextjs-cloudflare build` (`npm run cf:build`), not after `next build`.

## To confirm and fix (needs the Cloudflare dashboard)
1. Open the failing build's log from the check link and read the last error.
2. Compare Settings > Builds > Previews with the production build settings. The build command should run `npm run cf:build`; the preview command should create a preview or version rather than deploy to production.
3. Or turn off preview builds if they are not wanted. That removes the red check without affecting production.

Nothing here has been deployed; production deploys only from `master`.
