# Site structure

Each app in `apps/` is one site: `apps/main` (ourjamaah.org) and `apps/masjids`
(masjids.ourjamaah.org). `apps/masjids` keeps its own structure guide in
`apps/masjids/docs/site-structure.md`, with `features/` folders and shadcn `components/ui/`. A page picks a layout and lists sections; sections are built from
components. Shared pieces live in `packages/ui` and are imported as `@ourjamaah/ui/...`.

| Folder                                | Holds                                                                   |
| ------------------------------------- | ----------------------------------------------------------------------- |
| `apps/<app>/src/pages/`               | Routes only: metadata plus a list of sections                           |
| `apps/<app>/src/layouts/`             | App-specific page shells, if any                                        |
| `apps/<app>/src/components/sections/` | One file per page section                                               |
| `apps/<app>/src/components/`          | App-only components (cards)                                             |
| `apps/<app>/src/components/ui/`       | shadcn components (Cnippet first), owned by the app                     |
| `apps/<app>/src/data/`                | Typed content lists (for example `projects.ts`)                         |
| `packages/ui/src/`                    | `BaseLayout.astro` (head, meta, theme), `Header`, `Footer`, `Container` |
| `packages/ui/src/site.ts`             | Brand name, mission, description, contact email, account links          |
| `packages/ui/src/styles/`             | `tokens.css` (synced from brand, never edit) and `theme.css`            |
| `packages/ui/public/`                 | Favicons, logos and OG image (synced from brand)                        |

Imports point down only: pages → layouts and sections → components → `@ourjamaah/ui`.
`eslint.boundaries.mjs` fails the lint on an import against that direction. Use the `@/` alias for
imports from an app's `src/`.

Extract a component when two sections need the same markup. Move it to `packages/ui` when a second
app needs it.
