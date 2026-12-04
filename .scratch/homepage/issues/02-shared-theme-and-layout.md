# Shared Tailwind theme and layout in packages/ui

Status: resolved
Type: task

Give `packages/ui` the Tailwind v4 theme every site uses: a CSS entry (e.g. `@ourjamaah/ui/theme.css`)
that maps the synced brand tokens (`tokens.css`, never edited) to shadcn's semantic tokens, with
light and dark values. Replace the placeholder `global.css`. Move `site.ts` links to match
`../brand/ACCOUNTS.md` and add the contact email once ticket 01 is done.

Interface stays small: apps import the theme CSS, `BaseLayout`, `Header`, `Footer` and `site`.
Masjids is not migrated in this ticket.

Skills: `web-design-system`, `modern-web-guidance`, `site-structure`.

## Answer

`packages/ui/src/styles/theme.css` (brand tokens → shadcn semantic tokens, light and system dark,
`band` utility), `Container.astro`, logo header, footer with email, `site.ts` links and email.
Logos and the reverse symbol added to `pnpm sync:brand`. Documented in `docs/design-system.md`.
