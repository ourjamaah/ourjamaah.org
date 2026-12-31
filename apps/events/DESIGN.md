# Design: events.ourjamaah.org

The shared theme (`packages/ui`, [design system](../../docs/design-system.md)) gives the page its
frame: navy band, cream page, gold main button, Nunito and Figtree, the ring logo. The event adds
its own colours on top, so the page reads as more than navy and cream.

## Rung colours

The AI ladder has five rungs, and each rung has one colour. Wherever a rung shows up (the ladder,
the schedule bar and timeline, the outcome pictures) it uses the same colour, so people learn the
mapping once. Tokens are in `src/styles/event.css`.

| Rung                        | Token      | Hex       | `--rung-foreground` (#fff) on it |
| --------------------------- | ---------- | --------- | -------------------------------- |
| 1 Chat                      | `--rung-1` | `#2b66a8` | 5.9:1                            |
| 2 Make things in chat       | `--rung-2` | `#6f47a6` | 6.7:1                            |
| 3 An agent on your computer | `--rung-3` | `#11736d` | 5.7:1                            |
| 4 Put it online yourself    | `--rung-4` | `#ad4824` | 5.6:1                            |
| 5 Let it run without you    | `--rung-5` | `#3a7630` | 5.5:1                            |

Put `class="rung"` and `style="--rung: var(--rung-N)"` on an element to get `--rung-tint` (a pale
background: navy text on it is 10:1 or more in light mode, cream text 11:1 or more in dark mode) and
`--rung-ink` (the colour as text or icon: 5.2:1 or more on cream, 8:1 or more on dark navy).

Setup is neutral (`secondary`) and Dhuhr is gold (`accent`) in the schedule.

## First phone screen

The hero shows the promise, a picture of the result (`SiteMock.astro`, the flyer's drawing), the date, the
place and the Reserve button without scrolling on a phone of 390 x 664 or more. Everything people check after
that sits under the button.

## Map

`IdeaMap.astro` draws the morning with the visitor in the middle (`--you`). Branches use the rung colours, so
they differ from the printed flyer. Phones get their own drawing with the rails at the edges. In dark mode the
map keeps a cream ground.

## Pattern

The hero band carries a lattice of eight-point stars, after the eight people in the ring. It is
the band's gold at 16% opacity and fades out under the text on the left. Only the hero uses it.

## Tool logos

Badges from [favicons.page](https://favicons.page) (shape `superellipse`), saved in
`src/assets/logos/` so the page makes no third-party requests. Every badge uses the light
plate (`--theme light`) in both modes, so they all match. Show them with `components/Logo.astro`; give it `decorative` when the tool's name is
written beside it. The logos are their owners' trademarks, used to name the tools.

| File                | Source                             | Licence      |
| ------------------- | ---------------------------------- | ------------ |
| `chatgpt.svg`       | chatgpt.com (BIMI mail logo)       | Owner's logo |
| `claude.svg`        | claude.ai (thesvg catalog)         | CC0-1.0      |
| `gemini.svg`        | thesvg/google-gemini               | CC0-1.0      |
| `t3code.svg`        | t3.codes (site icon)               | Owner's logo |
| `github.svg`        | github.com (thesvg catalog)        | CC0-1.0      |
| `cloudflare.svg`    | cloudflare.com (BIMI)              | Owner's logo |
| `apple.svg`         | apple.com (BIMI)                   | Owner's logo |
| `windows.svg`       | thesvg/windows                     | MIT (thesvg) |
| `gmail.svg`         | thesvg/gmail                       | CC0-1.0      |
| `whatsapp.svg`      | whatsapp.com (site icon)           | Owner's logo |
| `panasonic.svg`     | panasonic.com (thesvg)             | CC0-1.0      |
| `syncthing.svg`     | syncthing.net (site icon)          | Owner's logo |
| `cohere.svg`        | cohere.com (thesvg)                | MIT (thesvg) |
| `ffmpeg.svg`        | ffmpeg.org (site icon)             | Owner's logo |
| `hyperframes.svg`   | hyperframes.heygen.com (site icon) | Owner's logo |
| `threejs.svg`       | threejs.org (thesvg)               | CC0-1.0      |
| `openstreetmap.svg` | openstreetmap.org (thesvg)         | CC0-1.0      |
| `resolve.svg`       | thesvg/davinci-resolve             | CC0-1.0      |
| `tokyodawn.svg`     | tokyodawn.net (site icon)          | Owner's logo |
| `fabfilter.svg`     | fabfilter.com (site icon)          | Owner's logo |
| `melda.svg`         | meldaproduction.com (site icon)    | Owner's logo |
| `youtube.svg`       | youtube.com (thesvg)               | CC0-1.0      |
| `facebook.svg`      | facebook.com (thesvg)              | CC0-1.0      |
| `waft.svg`          | usewaft.app (site icon)            | Owner's logo |

To add one: `node <favicons skill>/scripts/favicon.mjs get <domain> --shape superellipse --theme light --out
src/assets/logos/<name>.svg`, then add the name to `src/data/logos.ts`.
