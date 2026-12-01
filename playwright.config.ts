import { defineConfig, devices } from "@playwright/test";

// Browser tests against the built site. Run `npm run build` first, then
// `npm test`. The server serves dist/ the way Cloudflare Pages does.
const PORT = 3211;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  // Every page rises in on arrival, so layout is measured with reduced
  // motion; tests about motion turn it back on for themselves.
  use: { baseURL: `http://localhost:${PORT}`, contextOptions: { reducedMotion: "reduce" } },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "node scripts/serve.mjs",
    env: { PORT: String(PORT) },
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
  },
});
