# Analytics and Cloudflare settings

## Where to look

- **Visits:** Cloudflare dashboard, Web Analytics, property `ourjamaah.org`. Filter by hostname
  `masjids.ourjamaah.org`. Visits up to 2026-12-02 are under the old property `ayoubabed.xyz`,
  hostname `masjids.ayoubabed.xyz`.
- **Search:** Google Search Console. Add a Domain property for `ourjamaah.org`; the old Domain
  property `ayoubabed.xyz` holds history and shows the 301s.

## How collection works

Cloudflare injects the beacon automatically (automatic setup is on for the `ourjamaah.org` zone).
This app holds no tracking snippet or token, so do not add one: pages would be counted twice.

## Old address

`masjids.ayoubabed.xyz` 301-redirects to `https://masjids.ourjamaah.org`, keeping the path and query.
It is a Single Redirect in the `ayoubabed.xyz` zone (ruleset "Moved websites"), added 2026-12-02.
The hostname stays attached to the Worker in `wrangler.jsonc` so its DNS record and certificate
exist; the redirect runs before the Worker.

The `ayoubabed.xyz` zone also has a Configuration Rule, "Keep automatic Web Analytics off secondary
hosts and private tools", that still names `masjids.ayoubabed.xyz`. Redirects carry no beacon, so
it no longer matters for this site.

## Checked on 2026-11-26 (old address)

- The live home page carried one beacon and `/llms.txt` carried none.
- In a headless browser without blockers, the beacon loaded and `POST /cdn-cgi/rum` returned 204.
- Minimum TLS version for the `ayoubabed.xyz` zone was raised from 1.0 to 1.2.

## Gaps

- Ad blockers and filtering DNS hide visits, including the owner's own.
- Taps on directions, WhatsApp and website links are not counted.
- Visits before 2026-11-26 were not collected.

## Rollback

- Redirect: Cloudflare, `ayoubabed.xyz`, Rules, Redirect Rules: disable "Masjid directory moved to
  masjids.ourjamaah.org". The Worker serves the old address again at once.
- Response headers: [`public/_headers`](../public/_headers). Browsers remember the HTTPS-only header
  for a year; to withdraw it, serve `max-age=0` rather than deleting the line.
