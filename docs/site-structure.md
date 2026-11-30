# Site structure

A page picks a layout and lists sections; sections are built from components.

| Folder                     | Holds                                                      |
| -------------------------- | ---------------------------------------------------------- |
| `src/pages/`               | Routes only: metadata plus a list of sections              |
| `src/layouts/`             | Page shells (`BaseLayout.astro`: head, meta, favicons)     |
| `src/components/sections/` | One file per page section                                  |
| `src/components/`          | Shared components (header, footer, cards)                  |
| `src/styles/`              | `tokens.css` (synced from brand, never edit) and globals   |
| `src/site.ts`              | Site name, mission and description                         |
| `public/`                  | Favicons and OG image (synced from brand) and static files |

Imports point down only: pages → layouts and sections → components. `eslint.boundaries.mjs` fails
the lint on an import against that direction. Use the `@/` alias for imports from `src/`.

Extract a component when two sections need the same markup. Keep the header, footer and tokens
reusable: later Our Jamaah sites will copy them.
