# Build the homepage sections

Status: resolved
Type: task
Blocked by: 03

Build the sections in the order recorded in `map.md` (hero, live project, next up, get involved,
follow). Copy from `../brand/COPY.md`, links from `ACCOUNTS.md`. One section component per section
under `apps/main/src/sections/`; project data (live and next up) as one typed list so adding a
project is a one-line change.

Skills: `ux-intent`, `impeccable`, `refactoring-ui`, `web-ui-accessibility`. Run `pnpm verify`.

## Answer

Five sections in `apps/main/src/components/sections/`, projects in `src/data/projects.ts`. axe:
no violations in light or dark at 320 px; keyboard order and focus checked; `pnpm verify` passes.
Open: the one-line summaries for Dawah tabling, Printables and Resources are drafts; the owner
should confirm them (and add them to `COPY.md`).
