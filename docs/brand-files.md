# Brand files

Decided 2026-11-30: brand files are copied from https://github.com/ourjamaah/brand with a sync
script and committed here, so builds and CI need nothing extra.

```sh
pnpm sync:brand              # reads ../brand; set BRAND_DIR to use another checkout
```

It copies `tokens.css` to `src/styles/` and the favicons, apple-touch icon and OG image to
`public/`, and writes the brand commit to `brand.lock`. Never edit the copies: change the brand
repo, pull it, re-run the script and commit the result.
