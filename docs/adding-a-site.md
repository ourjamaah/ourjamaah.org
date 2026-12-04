# Adding a site

Each Our Jamaah site is an app under `apps/` on its own subdomain and Cloudflare Worker.

1. Copy `apps/main` to `apps/<name>` and delete its pages except `404.astro`, its
   `components/sections/`, `data/`, `PRODUCT.md` and `DESIGN.md`, and rewrite its `AGENTS.md`. Keep
   the Tailwind, React and shadcn setup: the shared theme needs it.
2. In `apps/<name>/package.json`, set `"name": "@ourjamaah/<name>"`. Keep the
   `"@ourjamaah/ui": "workspace:*"` dependency.
3. In `astro.config.mjs`, set `site` to `https://<name>.ourjamaah.org`. Keep
   `publicDir: "../../packages/ui/public"` so the shared brand files are served.
4. In `wrangler.jsonc`, set a new Worker `name` (for example `ourjamaah-<name>`). Leave the
   custom-domain route commented out until the owner approves it.
5. Build pages with `@ourjamaah/ui/BaseLayout.astro`. It brings the header, footer and theme
   ([design system](design-system.md)); wrap sections in `@ourjamaah/ui/Container.astro`.
6. Add root scripts if useful, for example
   `"dev:<name>": "pnpm --filter @ourjamaah/<name> dev"`.
7. Run `pnpm install`, `pnpm verify` and `pnpm --filter @ourjamaah/<name> deploy:dry-run`.

`pnpm verify` and CI already cover every app. Deploying and attaching the subdomain need the owner's
approval.
