// A short fingerprint of the résumé's text as built into dist/about.html.
// scripts/resume-pdf.mjs records it when it makes public/resume.pdf, and
// scripts/check-site.mjs compares it on every build, so the PDF can't quietly
// fall behind the About page.

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export const FINGERPRINT_FILE = path.resolve("scripts", "resume.fingerprint");

export function resumeFingerprint(outDir) {
  const html = fs.readFileSync(path.join(outDir, "about.html"), "utf8");
  const section = html.match(/<section\b[^>]*\bid="resume"[\s\S]*?<\/section>/)?.[0];
  if (!section) throw new Error('dist/about.html has no section with id="resume".');
  // The fold's button isn't part of the résumé, and comments aren't text.
  const text = section
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<summary\b[\s\S]*?<\/summary>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return crypto.createHash("sha256").update(text).digest("hex").slice(0, 16);
}
