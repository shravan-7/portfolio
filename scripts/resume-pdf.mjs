// Makes public/resume.pdf from the résumé on the About page, using the print
// styles in src/styles/global.css, and records the résumé's fingerprint so the
// build can tell when the PDF is out of date. Run it after `npm run build`
// whenever the résumé in content/site.ts changes, then build again so dist/
// carries the new PDF:
//
//   npm run build; npm run resume && npm run build
//
// (The first build stops at the check that the PDF is current, but dist/ is
// already written by then, which is all this script needs.)

import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import { FINGERPRINT_FILE, resumeFingerprint } from "./resume-fingerprint.mjs";

const PORT = 3297;
const OUT = path.resolve("public", "resume.pdf");

// The browser comes first: if it is missing, the script stops here, before
// there is a server to leave running.
const browser = await chromium.launch();
const server = spawn(process.execPath, ["scripts/serve.mjs"], {
  env: { ...process.env, PORT: String(PORT) },
  stdio: ["ignore", "pipe", "inherit"],
});
await new Promise((resolve, reject) => {
  server.stdout.once("data", resolve);
  server.once("exit", () => reject(new Error("The local server stopped. Is dist/ built?")));
});

try {
  const page = await browser.newPage();
  await page.emulateMedia({ media: "print", colorScheme: "light", reducedMotion: "reduce" });
  await page.goto(`http://localhost:${PORT}/about`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  // The full résumé is folded away on the page.
  await page.evaluate(() => document.querySelectorAll("details").forEach((d) => (d.open = true)));
  await page.pdf({ path: OUT, format: "A4", printBackground: true, preferCSSPageSize: true });
  fs.writeFileSync(FINGERPRINT_FILE, `${resumeFingerprint(path.resolve("dist"))}\n`);
  console.log(`resume-pdf: wrote ${path.relative(process.cwd(), OUT)}`);
} finally {
  await browser.close();
  server.kill();
}
