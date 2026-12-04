# Masjids cutover

How the owner moves production for masjids.ourjamaah.org from the old repo
(github.com/Today20092/tampa-bay-masjids) to this monorepo (`apps/masjids`), and how to roll back.
Only the owner does these steps; agents never deploy or change Cloudflare.

## Status: done 2026-12-02

- Workers Builds is connected to `ourjamaah/ourjamaah.org` with the settings below; the first
  production build from `main` succeeded on 2026-12-02. The old repo is disconnected.
- `masjids.ourjamaah.org` is the address. `masjids.ayoubabed.xyz` 301-redirects to it through a
  Single Redirect in the `ayoubabed.xyz` zone ([analytics.md](../apps/masjids/docs/analytics.md)).
- The expiry check runs here; the old repo's `Time expiry` workflow is disabled.
- The old repo is archived. Its unmerged branches are kept there for reference; see
  `.scratch/masjids-leftover-branches/`.

The rest of this page records how the move was done and how to roll it back.

## How it deploys today

Cloudflare Workers Builds, connected to the old repo. There is no deploy step in GitHub Actions.

- Worker `tampa-bay-masjids`, account `de011be818652cd288a0b1d934502de3`, static assets only (no
  script, bindings, secrets or database). Custom domains `masjids.ayoubabed.xyz` and
  `masjids.ourjamaah.org`; `workers_dev` off; preview URLs on.
- Merge to `main`: Cloudflare runs `pnpm verify`, then `pnpm exec wrangler deploy`.
- Pull request: Cloudflare builds a preview and comments its link.
- The build commands live in the dashboard (Worker, Settings, Builds), not in the repo
  (old repo `docs/branch-workflow.md`).
- GitHub Actions in the old repo: `ci.yml` (verify), `dependabot-auto-merge.yml` (merges minor and
  patch npm updates, which then deploy), `expiry.yml` (daily at 13:17 UTC, reads the live
  `masjids.json` and fails when a masjid's times are about to run out; read-only).

`apps/masjids/wrangler.jsonc` keeps the same Worker name, account and routes, so a deploy from here
replaces the live Worker in place.

## Before the cutover

1. Bring over anything merged into the old repo since the import (this PR imported `main` at
   `a2ced9d`):
   `git subtree pull --prefix=apps/masjids https://github.com/Today20092/tampa-bay-masjids main`
   Then `pnpm install`, `pnpm verify`, and open a PR. Unmerged old-repo branches (for example
   `docs/community-plan`) need merging there first, or re-applying here.
2. Freeze the old repo: no more merges to its `main` from here on.
3. The monorepo branch Cloudflare will deploy from (normally `main`) must contain `apps/masjids`
   and pass `pnpm verify`.
4. Check the Cloudflare GitHub app can see the `ourjamaah` organisation (GitHub, Settings,
   Applications, Cloudflare Workers and Pages, repository access).

## Cutover

1. Cloudflare dashboard, Workers & Pages, `tampa-bay-masjids`, Settings, Builds: **Disconnect** the
   old repo. The live site keeps serving its last deploy.
2. **Connect** `ourjamaah/ourjamaah.org` with:
   - Production branch: `main`
   - Root directory: `/` (repo root, so the workspace lockfile is used)
   - Build command: `pnpm verify`
   - Deploy command: `pnpm --filter @ourjamaah/masjids exec wrangler deploy`
   - Non-production branch deploy command:
     `pnpm --filter @ourjamaah/masjids exec wrangler versions upload`
   - Build watch paths, include: `apps/masjids/*`, `packages/*`, `package.json`,
     `pnpm-lock.yaml`, `pnpm-workspace.yaml` (so main-site-only changes do not redeploy masjids)
   - Environment variables: none needed. Keep whatever Node or pnpm version variables the old
     connection had, if any (Node 22.23+, pnpm 11 from `packageManager`).
3. Trigger a build of `main` (Builds, Retry/Trigger build), or merge a small PR, and check
   https://masjids.ourjamaah.org and https://masjids.ayoubabed.xyz load and show today's times.
   Alternative without Workers Builds: from `apps/masjids`, `pnpm exec wrangler deploy` while
   logged in with wrangler to that account.
4. Enable the expiry check here: in `.github/workflows/masjids-expiry.yml`, restore the `schedule`
   block and delete `if: false`. In the old repo, disable `Time expiry` (Actions, the workflow,
   Disable workflow) so it does not run twice.
5. Note: once connected, Dependabot minor/patch merges to `main` here deploy masjids too, as they
   did in the old repo.
6. Archive the old repo (GitHub, Settings, Archive this repository) once a monorepo deploy has
   worked. Archiving stops its workflows. Optionally point its README at this repo first.

No secrets move: the site has no Worker secrets, and Workers Builds uses its own Cloudflare token.
Web Analytics is set in Cloudflare (old repo `docs/analytics.md`) and is unaffected.

## Roll back

1. Settings, Builds: disconnect `ourjamaah/ourjamaah.org`; unarchive the old repo if needed and
   reconnect it with its old commands (`pnpm verify`, `pnpm exec wrangler deploy`).
2. If a bad deploy is live: Worker, Deployments, pick the last good version, **Rollback**
   (or `wrangler rollback` from either checkout). This is instant and needs no build.
3. Re-enable `Time expiry` in the old repo and put `if: false` back here.
