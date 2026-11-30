# ourjamaah.org

The main website for Our Jamaah, a volunteer-run community project: "Bringing Muslims together, one
jamaah at a time." Astro, deployed on Cloudflare Workers static assets.

## Read first

- Brand: https://github.com/ourjamaah/brand (local: `../brand`). `BRAND.md` (logo, colours, type,
  rules), `COPY.md` (approved wording), `ACCOUNTS.md` (every official link), `tokens.css` (colours
  and fonts), `dist/` (logos, favicons, social image). Use these; don't invent colours, copy or links.
- Reference site: the masjid directory at https://masjids.ourjamaah.org (local:
  `C:/Users/User/Documents/tampa-bay-masjids`). Copy its stack, tooling and workflow where they fit,
  and read its `docs/community-plan.md` and `docs/adr/0005-two-brands.md` for why Our Jamaah exists.

## Scope of version 1

A hub page: the mission, a card per project (Masjids is live; dawah tabling, printables and
resources are coming), links to YouTube and other accounts, and a "get involved" section. Build it so
later Our Jamaah sites can reuse its header, footer and tokens.

## Rules

- Our Jamaah is community-run and not tied to one person: no personal names, phone numbers or
  personal emails on the site or in this public repo.
- The name and logo are all rights reserved; they are not covered by the code licence.
- Open pull requests only when the owner asks; never push to `main` or deploy without approval.

## Setup and verification

Node 22.23+ and pnpm 11 (`packageManager` pins it; run `corepack enable` if `pnpm` is missing).

```sh
pnpm install
pnpm dev               # http://localhost:4321, also on the network (--host)
pnpm verify            # format check, astro check, lint, unused code (knip), build; CI runs this
pnpm format            # fix formatting
pnpm sync:brand        # refresh brand files from ../brand (docs/brand-files.md)
pnpm deploy:dry-run    # build and check the Worker config without deploying
```

Run `pnpm verify` before calling work done.

- Before adding or moving components, read [the site structure](docs/site-structure.md).
- For branches, worktrees, PRs or merging, read [the Git workflow](docs/branch-workflow.md).
- `src/styles/tokens.css` and the brand images in `public/` are synced copies: never edit them.
- Hosting: Cloudflare Workers static assets (`wrangler.jsonc`). No deploy or custom domain yet.
