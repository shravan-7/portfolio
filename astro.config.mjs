import { defineConfig } from "astro/config";

// The whole site is static: `astro build` writes it to out/, which
// Cloudflare Pages serves as plain files. Pages are written as about.html
// rather than about/index.html, so addresses have no trailing slash. Every
// file stays a file, however small: the site's content security policy
// allows fonts and images only from the site itself, not data: addresses.
export default defineConfig({
  site: "https://csshravankumar.pages.dev",
  outDir: "./out",
  trailingSlash: "never",
  build: { format: "file" },
  devToolbar: { enabled: false },
  vite: { build: { assetsInlineLimit: 0 } },
});
