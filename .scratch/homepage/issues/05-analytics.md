# Cloudflare Web Analytics for ourjamaah.org

Status: resolved
Type: task

Once the owner approves deploying `apps/main` and attaching `ourjamaah.org`, turn on Web Analytics
for the hostname in the Cloudflare dashboard (automatic setup injects the beacon on proxied
hostnames, so no code change). If a manual beacon is needed instead, add it once in
`packages/ui/src/BaseLayout.astro`. Use the `website-analytics` skill.

## Answer

Web Analytics property for `ourjamaah.org` already existed (site tag `a7826e872abe4b2e9f70a12f6445c9e2`,
zone-wide, `auto_install: true`, one include-all rule). Live HTML from `https://ourjamaah.org/` and
`/nope` contained no `cloudflareinsights` script (repeated GETs, browser user agent, cache-busted), so
automatic injection does not reach this Worker custom domain. `masjids.ourjamaah.org` also shows no
beacon; its analytics were left untouched.

Added the manual snippet for the main app only: `BaseLayout` takes an optional `beaconToken` prop and
renders the beacon only when given; `apps/main` passes the public token from
`apps/main/src/data/analytics.ts` on both pages. Masjids does not pass it, so its build has no beacon
(`grep` of `apps/masjids/dist/index.html` finds none).

Verified: `pnpm verify` passes; `apps/main/dist/index.html` contains one beacon script with the token.
Not yet verified (needs deploy): delivered HTML, beacon request in a browser, dashboard data. Leave
`auto_install` on; Cloudflare skips pages that already embed the beacon (recheck for duplicates after
deploy). Reports: Cloudflare dashboard, Web Analytics, `ourjamaah.org`.
