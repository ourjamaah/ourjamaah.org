# ourjamaah.org (apps/main)

The Our Jamaah hub page. Read the repo-root `AGENTS.md` first; its rules come first.

Astro 7 + Tailwind v4 + shadcn on Base UI with Cnippet components. React renders components to HTML
at build time; the page ships no JavaScript. Add `client:*` only for a real interactive island.

## Map

| Path                       | Holds                                                                      |
| -------------------------- | -------------------------------------------------------------------------- |
| `src/pages/index.astro`    | The home page: a list of sections, nothing else                            |
| `src/components/sections/` | One file per section (Hero, LiveProject, NextUp, GetInvolved, Follow)      |
| `src/components/ui/`       | shadcn components, added with `pnpm dlx shadcn@latest add @cnippet/<name>` |
| `src/data/projects.ts`     | Every project; add one entry, give it `href` when it goes live             |
| `PRODUCT.md`, `DESIGN.md`  | Who the site is for and how it looks; read before design work              |

Header, footer, `Container`, site links and the theme come from `@ourjamaah/ui`
(`packages/ui`). Shared terms are in the root `GLOSSARY.md`.

## Before you change anything

- Copy, links and the contact email come from `../brand` (`COPY.md`, `ACCOUNTS.md`) through
  `@ourjamaah/ui/site`. Don't write new claims; a project not live yet stays in "Next up".
- Colours: [design system](../../docs/design-system.md). Semantic tokens only.
- `shadcn add` also edits `packages/ui/src/styles/theme.css` (it adds `.dark` blocks and stray
  tokens). Remove those edits: dark mode follows the system setting.
- Load each website skill from the global instructions whose line matches the task.

## Commands

From the repo root: `pnpm dev` (this app), `pnpm verify` before calling work done.
