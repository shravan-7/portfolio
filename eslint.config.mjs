import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Next.js's recommended rules, including React hooks and accessibility.
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "dist/**", ".astro/**", "next-env.d.ts", "test-results/**", "playwright-report/**", ".impeccable/**", "prototypes/**"]),
]);
