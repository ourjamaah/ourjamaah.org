# Design: ourjamaah.org

The brand is fixed (`../brand/BRAND.md`): navy, cream and gold, Nunito 800 headings, Figtree text,
the ring logo. Tokens and contrast are in [docs/design-system.md](../../docs/design-system.md). This
file records how the hub uses them.

## World

Warm and plain, like the brand's voice. One navy band carries the brand at the top: the mission as
the headline, the reverse ring symbol beside it on wide screens, and one gold button. Below it, the
page is cream (or deep navy in dark mode) with plain sections; colour does work, not decoration.

## Page order

1. **Band (hero):** mission headline, short bio from `COPY.md`, gold "Find a masjid" button, and a
   "Help build it" text link to Get involved.
2. **Use it today:** one wide card per live project with its own button.
3. **Next up:** a ruled list, not cards; each row has a "Help build this" email link.
4. **Get involved:** the `COPY.md` about paragraph on a `secondary` panel, with the email button.
5. **Follow along:** outline buttons for live accounts only.

## Printables page

`/printables` lists flyers from `src/data/printables.ts`. Each print is a card with its preview and
one download button: the first print (colour) is the primary button, the rest are outline. PDFs
and previews live in `src/assets/printables/` and get hashed URLs at build, so share the page (or
`go.ourjamaah.org/flyer`), never a PDF link.

## Rules

- One primary (filled) button per section; everything else is a text link or outline button.
- Text links are underlined with a gold (accent) underline; inside the band, the gold comes from
  `primary`.
- Cards: `rounded-2xl`, one border, no shadow stack. Lists of coming work are never cards.
- No eyebrow labels, section numbers, gradients, icons standing in for words, or stock photos.
  There are no real photos yet; don't invent any.
- Body text stays under about 65 characters per line; headings use `text-balance`.
