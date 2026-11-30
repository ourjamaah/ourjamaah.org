// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ourjamaah.org",
  // The toolbar covers the footer when previewing on a phone.
  devToolbar: { enabled: false },
  // Favicons and the OG image are shared brand files in @ourjamaah/ui.
  publicDir: "../../packages/ui/public",
});
