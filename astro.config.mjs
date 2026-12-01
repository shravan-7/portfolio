import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import { checkSite } from "./scripts/check-site.mjs";

// The whole site is static: `astro build` writes it to dist/, which
// Cloudflare Pages serves as plain files. Pages are written as about.html
// rather than about/index.html, so addresses have no trailing slash. Every
// file stays a file, however small: the site's content security policy
// allows fonts and images only from the site itself, not data: addresses.
export default defineConfig({
  site: "https://csshravankumar.pages.dev",
  trailingSlash: "never",
  build: { format: "file" },
  devToolbar: { enabled: false },
  vite: { build: { assetsInlineLimit: 0 } },
  // Every build ends by checking what it wrote (scripts/check-site.mjs), so a
  // broken link, a missing description or an out-of-date résumé PDF fails it
  // and stops the deploy.
  integrations: [
    {
      name: "check-site",
      hooks: {
        "astro:build:done": ({ dir, logger }) => logger.info(checkSite(fileURLToPath(dir))),
      },
    },
  ],
});
