// Copies brand files from the ourjamaah/brand checkout (default ../brand, or BRAND_DIR) into packages/ui, shared by every app.
// The copies are committed; brand.lock records which brand commit they came from.
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const brand = resolve(process.env.BRAND_DIR ?? "../brand");
const files = {
  "tokens.css": "packages/ui/src/styles/tokens.css",
  "dist/favicon.ico": "packages/ui/public/favicon.ico",
  "dist/icon.svg": "packages/ui/public/icon.svg",
  "dist/icon-180.png": "packages/ui/public/apple-touch-icon.png",
  "dist/icon-192.png": "packages/ui/public/icon-192.png",
  "dist/icon-512.png": "packages/ui/public/icon-512.png",
  "dist/og-image-1200.png": "packages/ui/public/og-image.png",
  "dist/logo-horizontal-color.svg":
    "packages/ui/public/logo-horizontal-color.svg",
  "dist/logo-horizontal-reverse.svg":
    "packages/ui/public/logo-horizontal-reverse.svg",
  "dist/symbol-reverse.svg": "packages/ui/public/symbol-reverse.svg",
};

for (const [from, to] of Object.entries(files)) {
  const src = join(brand, from);
  if (!existsSync(src))
    throw new Error(`Missing ${src}. Clone ourjamaah/brand or set BRAND_DIR.`);
  copyFileSync(src, to);
}
const commit = execFileSync("git", ["-C", brand, "rev-parse", "HEAD"], {
  encoding: "utf8",
}).trim();
writeFileSync("packages/ui/brand.lock", `${commit}\n`);
console.log(
  `Copied ${Object.keys(files).length} brand files from ourjamaah/brand@${commit.slice(0, 7)}`,
);
