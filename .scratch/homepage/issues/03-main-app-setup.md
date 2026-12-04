# Set up apps/main: stack, agent docs, design contract

Status: resolved
Type: task
Blocked by: 02

- Add Tailwind v4, shadcn on Base UI (`components.json`) and the Cnippet registry, as in Bayaan
  Academy `02-website`. React only in islands.
- Add `apps/main/AGENTS.md` (app map, commands, "read the root `AGENTS.md` first") and
  `apps/main/CLAUDE.md` containing `@AGENTS.md`.
- Write `apps/main/DESIGN.md` with `impeccable` from `../brand/BRAND.md`.
- Add Cloudflare Web Analytics through `BaseLayout` (`website-analytics`); the beacon token waits
  until the site has its domain.

## Answer

Tailwind v4, React, shadcn (`components.json` with the Cnippet registry) and the Cnippet button.
`apps/main/AGENTS.md` + `CLAUDE.md`, `PRODUCT.md`, `DESIGN.md`. Analytics moved to ticket 05: it
needs the deployed domain.
