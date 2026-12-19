// @ts-check
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://events.ourjamaah.org",
  // React renders shadcn components to HTML at build time; add client:* only for real islands.
  integrations: [react()],
  // The toolbar covers the footer when previewing on a phone.
  devToolbar: { enabled: false },
  // Favicons, logos and the OG image are shared brand files in @ourjamaah/ui.
  publicDir: "../../packages/ui/public",
  vite: { plugins: [tailwindcss()] },
});
