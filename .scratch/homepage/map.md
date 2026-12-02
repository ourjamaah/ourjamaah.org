# Homepage (apps/main): wayfinding map

Goal: version 1 of ourjamaah.org, the hub page described in the root `AGENTS.md` ("Scope of version 1").

## Notes

- Brand, copy and links come from `../brand` (`BRAND.md`, `COPY.md`, `ACCOUNTS.md`); don't invent them.
- Shared header, footer and tokens live in `packages/ui`; later sites reuse them.
- Reference setups: Bayaan Academy `02-website` (Astro + Tailwind v4 + shadcn on Base UI + Cnippet,
  `docs/content-strategy.md`, `docs/design-system.md`, `DESIGN.md`).

## Decisions so far

- **Audience and main action** (2026-12-02): local Muslims in Tampa Bay; the one thing they should do
  is open a live project (Masjids today). Getting involved is secondary.

- **Projects not yet live** (2026-12-02): Masjids gets the main card; coming projects go in a compact
  "next up" list, each with a "help build this" link that doubles as the get-involved pitch.

- **Stack** (2026-12-02): match masjids and Bayaan: Tailwind v4 + shadcn on Base UI + Cnippet, React only
  in islands. The shared Tailwind theme and components move into `packages/ui`.

- **Contact channel** (2026-12-02): `salam@ourjamaah.org`, hosted on Fastmail (owner's paid account),
  so replies come from the address. Ticket 01. Version 1 links it with `mailto:`.

- **Sections** (2026-12-02), top to bottom: hero (mission line + "Find a masjid"), live project (big
  Masjids card), next up (dawah tabling, printables, resources, each "help build this"), get involved
  (about paragraph from `COPY.md` + email), follow (YouTube, GitHub). Header and footer from `packages/ui`.

- **Shared UI** (2026-12-02): `packages/ui` holds a few deep modules every site needs: BaseLayout
  (head, meta, theme, analytics), Header, Footer, site data, and the Tailwind theme that maps brand
  tokens to shadcn tokens. Each app keeps its own shadcn components; one moves to `packages/ui` only
  when a second app needs it (already the rule in `docs/site-structure.md`).

- **UI SDK (ui-sdk.dev)** (2026-12-02): not for version 1. It supplies interaction behaviours (popups,
  typeahead, drag, roving focus); the hub is a static content page with almost none, and Base UI
  already covers them in masjids. Revisit when a project needs a custom interactive widget.

- **Built** (2026-12-02): tickets 01–04 resolved; see each ticket's Answer. Design recorded in
  `apps/main/DESIGN.md`; theme in `docs/design-system.md`.

## Fog

- Deploy the analytics beacon change (ticket 05, resolved in code, awaiting deploy), then check the dashboard.
- Confirm the draft summaries for the three "next up" projects.
