# Design system

Every Our Jamaah site built on `@ourjamaah/ui` gets one theme from
`packages/ui/src/styles/theme.css`, imported by `BaseLayout`. `apps/masjids` keeps its own design.

## Rules

- Components use semantic tokens only (`bg-background`, `text-muted-foreground`, `border-border`).
  No hex values, no Tailwind palette classes (`bg-white`, `text-gray-500`), no `var(--navy)` outside
  `theme.css`. Vendored shadcn files in `components/ui/` are the exception.
- Brand colours come from `tokens.css`, synced from the brand repo. Never edit it; derive new
  shades in `theme.css` with `color-mix()`.
- The brand (navy, cream, gold, the fonts and the logo) is what ties every Our Jamaah site, event
  and print together. It is not the only palette: a site or event may add its own colours in one
  app-level token file, with their contrast pairs in that app's `DESIGN.md` (example:
  `apps/events/src/styles/event.css`). Components use those tokens, never raw hex.
- Gold is for small accents and the band's main button, never for body text on cream (2.5:1).
- Dark mode follows the system setting (`prefers-color-scheme`); there is no toggle. Tailwind's
  `dark:` variant uses the same media query.
- The `cn` helper concatenates classes; it does not merge conflicting Tailwind classes. Change a
  component's colours by re-pointing tokens (see `band`), not by passing `bg-*` overrides.
- Headings use Nunito 800 (`font-display`), text uses Figtree (`font-sans`).

## Tokens

| Token                                     | Light                       | Dark                      | Contrast            |
| ----------------------------------------- | --------------------------- | ------------------------- | ------------------- |
| `background` / `foreground`               | cream / navy                | navy-950 / cream          | 11.6:1 / 16.0:1     |
| `card` / `card-foreground`                | white / navy                | navy-900 / cream          | 12.2:1 / 14.0:1     |
| `primary` / `primary-foreground`          | navy / cream                | gold / navy-950           | 11.6:1 / 6.3:1      |
| `secondary` / `secondary-foreground`      | cream-200 / navy            | navy / cream              | ≥10:1 / 11.6:1      |
| `muted-foreground` on background, muted   | navy-muted                  | cream-muted               | ≥5.5:1 / ≥8.7:1     |
| `accent` / `accent-foreground`            | gold / navy                 | gold / navy-950           | 4.6:1 / 6.3:1       |
| `border`, `input`, `ring`                 | cream-300, navy-muted, navy | navy-line, navy-300, gold | input and ring ≥3:1 |
| `band` / `band-foreground` / `band-muted` | navy / cream / cream-muted  | same                      | 11.6:1 / 7.3:1      |

## The band

`class="band"` makes a full navy section (the hero). Inside it, `primary` becomes gold and
`muted-foreground` becomes `band-muted`, so standard buttons and text need no overrides.

## Adding a token

Define it under `:root` and inside the dark media query in `theme.css`, expose it in
`@theme inline` if utilities need it, check its contrast in both themes, and add a row here.
