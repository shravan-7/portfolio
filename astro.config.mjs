import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import { checkSite } from "./scripts/check-site.mjs";
import { listScriptHashes } from "./scripts/script-hashes.mjs";

// "src/components/ThemeSwitch.astro?astro&type=script..." is "theme-switch",
// and "src/pages/work/[slug].astro" is "work-slug".
function scriptName(chunk) {
  const file = chunk.facadeModuleId?.split("?")[0] ?? "";
  const component = file.match(/\/src\/(?:components|layouts|pages)\/(.+)\.astro$/)?.[1];
  if (!component) return chunk.name;
  return component
    .replace(/[[\]]/g, "")
    .replace(/\//g, "-")
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase();
}

const assetFileNames = (asset) =>
  asset.names[0]?.endsWith(".css") ? "_astro/site.[hash].css" : "_astro/[name].[hash][extname]";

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
  vite: {
    build: { assetsInlineLimit: 0 },
    // Files in /_astro/ are named for what they are: a component's script
    // after the component (theme-switch.[hash].js, work-slug.[hash].js for
    // work/[slug].astro), and the stylesheet site.[hash].css. Left alone,
    // they would be named after Astro's internal module ids, and the
    // stylesheet after whichever component it met first.
    // The stylesheet and fonts are written by the build that renders the
    // pages; the scripts by the build for the browser.
    environments: {
      prerender: { build: { rolldownOptions: { output: { assetFileNames } } } },
      client: {
        build: {
          rolldownOptions: {
            output: { entryFileNames: (chunk) => `_astro/${scriptName(chunk)}.[hash].js`, assetFileNames },
          },
        },
      },
    },
  },
  // Every build ends by listing the pages' inline scripts in the content
  // security policy (scripts/script-hashes.mjs), then checking what it wrote
  // (scripts/check-site.mjs), so a broken link, a missing description or an
  // out-of-date résumé PDF fails it and stops the deploy.
  integrations: [
    {
      name: "script-hashes",
      hooks: {
        "astro:build:done": ({ dir, logger }) => logger.info(listScriptHashes(fileURLToPath(dir))),
      },
    },
    {
      name: "check-site",
      hooks: {
        "astro:build:done": ({ dir, logger }) => logger.info(checkSite(fileURLToPath(dir))),
      },
    },
  ],
});
