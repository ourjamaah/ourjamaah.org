# Brand files

Decided 2026-11-30: brand files are copied from https://github.com/ourjamaah/brand with a sync
script and committed here, so builds and CI need nothing extra.

```sh
pnpm sync:brand              # reads ../brand; set BRAND_DIR to use another checkout
```

It copies `tokens.css` to `packages/ui/src/styles/` and the favicons, apple-touch icon and OG image
to `packages/ui/public/`, and writes the brand commit to `packages/ui/brand.lock`. Every app uses
this one copy (apps set `publicDir` to `packages/ui/public`). Never edit the copies: change the brand
repo, pull it, re-run the script and commit the result.
