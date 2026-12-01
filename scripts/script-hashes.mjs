// The content security policy lets a script written into a page run only if
// its exact text is listed in the policy, by hash. astro.config.mjs runs this
// at the end of every `astro build`: it hashes each script written into the
// built pages (the theme script before the first paint, the speculation
// rules) and writes the hashes into dist/_headers, in place of the
// 'inline-script-hashes' placeholder in public/_headers. A script that finds
// its way into a page any other way matches no hash, and the browser refuses
// to run it. Structured data is data, not a script, so it needs no hash.

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const PLACEHOLDER = "'inline-script-hashes'";

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "_astro" ? [] : htmlFiles(full);
    return entry.name.endsWith(".html") ? [full] : [];
  });
}

// Lists the hashes in dir/_headers, and returns a line saying how many.
// Throws if the placeholder is missing, so the policy is never left without
// them.
export function listScriptHashes(dir) {
  const hashes = new Set();
  for (const file of htmlFiles(dir)) {
    const html = fs.readFileSync(file, "utf8");
    for (const [, attributes, code] of html.matchAll(/<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (/type="application\/ld\+json"/.test(attributes)) continue;
      hashes.add(`'sha256-${crypto.createHash("sha256").update(code, "utf8").digest("base64")}'`);
    }
  }
  const file = path.join(dir, "_headers");
  const headers = fs.readFileSync(file, "utf8");
  if (!headers.includes(PLACEHOLDER)) {
    throw new Error(`public/_headers has no ${PLACEHOLDER} in its script-src for the build to fill in.`);
  }
  fs.writeFileSync(file, headers.replaceAll(PLACEHOLDER, [...hashes].join(" ")));
  return `${hashes.size} inline scripts listed in the content security policy.`;
}
