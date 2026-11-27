// Makes public/resume.pdf from the résumé on the About page, using the print
// styles in app/globals.css. Run it after `npm run build` whenever the résumé
// in content/site.ts changes, then build again so out/ carries the new PDF:
//
//   npm run build && npm run resume && npm run build

import { spawn } from "node:child_process";
import path from "node:path";
import { chromium } from "@playwright/test";

const PORT = 3297;
const OUT = path.resolve("public", "resume.pdf");

const server = spawn(process.execPath, ["scripts/serve.mjs"], {
  env: { ...process.env, PORT: String(PORT) },
  stdio: ["ignore", "pipe", "inherit"],
});
await new Promise((resolve, reject) => {
  server.stdout.once("data", resolve);
  server.once("exit", () => reject(new Error("The local server stopped. Is out/ built?")));
});

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.emulateMedia({ media: "print", colorScheme: "light" });
  await page.goto(`http://localhost:${PORT}/about`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: OUT, format: "A4", printBackground: true, preferCSSPageSize: true });
  console.log(`resume-pdf: wrote ${path.relative(process.cwd(), OUT)}`);
} finally {
  await browser.close();
  server.kill();
}
