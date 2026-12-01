import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import astro from "eslint-plugin-astro";

// JavaScript's and TypeScript's recommended rules, and Astro's, with its
// accessibility checks on the markup in .astro files. The scripts in
// scripts/ run in Node, and hand some functions to the browser.
export default defineConfig([
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  ...astro.configs["jsx-a11y-recommended"],
  { files: ["scripts/**", "*.config.*"], languageOptions: { globals: { ...globals.node, ...globals.browser } } },
  globalIgnores(["dist/**", ".astro/**", "test-results/**", "playwright-report/**", ".impeccable/**", "prototypes/**"]),
]);
