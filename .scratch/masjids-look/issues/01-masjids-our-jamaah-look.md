# Give the masjid directory the Our Jamaah look

Status: needs-triage
Type: task

`masjids.ourjamaah.org` still looks like the original Tampa Bay Masjids site: its own header,
footer, colours and theme switch (`apps/masjids/DESIGN.md`). The hub at `ourjamaah.org` uses the
shared Our Jamaah brand from `packages/ui`. A visitor moving between them should feel they are on
the same project.

## Decide first

- How much changes: only the shared header and footer, or the colours and type too?
- What stays the directory's own: the map, the times table, the sky and solar visuals.
- Whether the theme switch stays, and matches the hub's.

## Notes

- Read `docs/design-system.md` and `docs/site-structure.md` before starting, and
  `apps/masjids/AGENTS.md` before touching the app.
- Brand rules, colours and wording come from the brand repo (`../brand`): `BRAND.md`, `COPY.md`,
  `tokens.css`. Don't invent new ones.
- Old-repo branches with related ideas are listed in `.scratch/masjids-leftover-branches/`.
