# ourjamaah.org

The Our Jamaah websites, a volunteer-run community project: "Bringing Muslims together, one
jamaah at a time." A pnpm workspace: each site is an Astro app under `apps/` on its own subdomain and
Cloudflare Worker (static assets), and all of them share the brand and UI in `packages/ui`.

| Path            | Holds                                                                                    |
| --------------- | ---------------------------------------------------------------------------------------- |
| `apps/main/`    | ourjamaah.org (Worker `ourjamaah-org`)                                                   |
| `apps/masjids/` | masjids.ourjamaah.org, the Tampa Bay masjid directory (Worker `tampa-bay-masjids`, live) |
| `packages/ui`   | `@ourjamaah/ui`: BaseLayout, Header, Footer, Container, site data, theme, brand files    |

To add a site, follow [adding a site](docs/adding-a-site.md).

## Read first

- Brand: https://github.com/ourjamaah/brand (local: `../brand`). `BRAND.md` (logo, colours, type,
  rules), `COPY.md` (approved wording), `ACCOUNTS.md` (every official link), `tokens.css` (colours
  and fonts), `dist/` (logos, favicons, social image). Use these; don't invent colours, copy or links.
- Masjid directory: https://masjids.ourjamaah.org, now `apps/masjids` (imported with its history
  from github.com/Today20092/tampa-bay-masjids, now archived). It keeps its own design (`apps/masjids/DESIGN.md`)
  and agent guide (`apps/masjids/AGENTS.md`); read that guide before changing the app.

## Scope of version 1

A hub page: the mission, a card per project (Masjids is live; dawah tabling, printables and
resources are coming), links to YouTube and other accounts, and a "get involved" section. Build it so
later Our Jamaah sites can reuse its header, footer and tokens.

## Rules

- Our Jamaah is community-run and not tied to one person: no personal names, phone numbers or
  personal emails on the site or in this public repo.
- The name and logo are all rights reserved; they are not covered by the code licence.
- Open pull requests only when the owner asks; never push to `main` or deploy without approval. The
  scheduled `masjid-times` runs are pre-approved ([how they work](apps/masjids/AGENTS.md#scheduled-runs)).

## Setup and verification

Node 22.23+ and pnpm 11 (`packageManager` pins it; run `corepack enable` if `pnpm` is missing).

```sh
pnpm install
pnpm dev               # main app at http://localhost:4321, also on the network (--host)
pnpm dev:masjids       # masjid directory
pnpm verify            # whole workspace: format check, tests, type check (tsrs), lint, unused code (knip), build; CI runs this
pnpm format            # fix formatting
pnpm sync:brand        # refresh brand files from ../brand (docs/brand-files.md)
pnpm test              # unit tests (Vitest, masjids app)
pnpm deploy:dry-run    # build every app and check its Worker config without deploying
pnpm --filter @ourjamaah/<app> <script>   # run a script in one app
```

Run `pnpm verify` before calling work done.

- Before adding or moving components, read [the site structure](docs/site-structure.md).
- Before any colour, theme or token change, read [the design system](docs/design-system.md).
- For branches, worktrees, PRs or merging, read [the Git workflow](docs/branch-workflow.md).
- `packages/ui/src/styles/tokens.css`, the brand images in `packages/ui/public/` and
  `packages/ui/brand.lock` are synced copies: never edit them.
- Hosting: one Cloudflare Worker per app (`apps/<app>/wrangler.jsonc`). `apps/main` is live at
  https://ourjamaah.org, deployed by hand with `wrangler deploy` from `apps/main`. `apps/masjids`
  deploys through Cloudflare Workers Builds: a merge to `main` that touches it goes live, and each PR
  gets a preview ([the masjids cutover](docs/masjids-cutover.md)).

## Agent skills

### Issue tracker

Local markdown under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Domain docs

Multi-context: `GLOSSARY-MAP.md` points at each app's `GLOSSARY.md`. See `docs/agents/domain.md`.

## Shared video and graphics

Reusable video, animation and graphics work lives in the HyperFrames workspace (on the main PC: `C:\Users\User\Documents\hyperframes`, added to this T3 project as an extra folder). Before you use or change anything there, read its `AGENTS.md`, and check `shared/brand`, `shared/compositions` and `shared/assets` before you make new material. Copy the files this project needs; leave the originals in HyperFrames.
