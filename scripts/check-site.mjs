// Checks the built site before it is deployed. astro.config.mjs runs it at the
// end of every `astro build`, so a failure stops the Cloudflare Pages deploy.
//
// - every internal link and asset points at a file that exists
// - every in-page link (#section) points at an id on that page
// - every image has alt text
// - every page has one h1, a title and a description
// - the published address is not a placeholder
// - the JavaScript each page loads stays inside a budget
// - public/resume.pdf was made from the résumé now on the About page

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { FINGERPRINT_FILE, resumeFingerprint } from "./resume-fingerprint.mjs";

// Compressed JavaScript per page, in kilobytes: its own files and the small
// scripts written into it. Raise it on purpose, not by accident.
const JS_BUDGET_KB = 25;

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "_astro" ? [] : htmlFiles(full);
    return entry.name.endsWith(".html") ? [full] : [];
  });
}

// Mirrors how Cloudflare Pages resolves a clean address.
function exists(dir, urlPath) {
  const file = path.join(dir, decodeURIComponent(urlPath));
  return [file, `${file}.html`, path.join(file, "index.html")].some(
    (candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile(),
  );
}

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, "g")) ?? [];
const gzipped = new Map();
const gzipSize = (file) => {
  if (!gzipped.has(file)) gzipped.set(file, zlib.gzipSync(fs.readFileSync(file)).length);
  return gzipped.get(file);
};

// Checks the site built into dir. Throws, listing every problem, if there
// are any; otherwise returns a line saying what was checked.
export function checkSite(dir) {
  const problems = [];
  const fail = (page, message) => problems.push(`${page}: ${message}`);
  let largest = { page: "", kb: 0 };
  const pages = htmlFiles(dir);

  for (const file of pages) {
    const page = "/" + path.relative(dir, file);
    const html = fs.readFileSync(file, "utf8");
    // The 404 page and search engine verification files are not real pages.
    const special = page === "/404.html" || /^\/google[0-9a-f]+\.html$/.test(page);

    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    for (const tag of [...tags(html, "a"), ...tags(html, "link"), ...tags(html, "img"), ...tags(html, "script")]) {
      const url = attr(tag, "href") ?? attr(tag, "src");
      if (!url || url.startsWith("//") || /^[a-z]+:/i.test(url)) continue;
      if (url.startsWith("#")) {
        if (url.length > 1 && !ids.has(decodeURIComponent(url.slice(1)))) fail(page, `link to missing section ${url}`);
        continue;
      }
      const target = url.split(/[?#]/)[0];
      if (target.startsWith("/") && !exists(dir, target)) fail(page, `broken link or asset ${url}`);
    }

    for (const img of tags(html, "img")) {
      if (!attr(img, "alt")?.trim()) fail(page, `image without alt text: ${attr(img, "src")}`);
      for (const candidate of (attr(img, "srcset") ?? "").split(",")) {
        const url = candidate.trim().split(/\s+/)[0];
        if (url?.startsWith("/") && !exists(dir, url)) fail(page, `broken image in srcset ${url}`);
      }
    }

    if (!special) {
      const h1s = tags(html, "h1").length;
      if (h1s !== 1) fail(page, `has ${h1s} h1 headings, expected 1`);
      if (!/<title>[^<]+<\/title>/.test(html)) fail(page, "has no title");
      if (!/<meta name="description" content="[^"]+"/.test(html)) fail(page, "has no description");
      if (html.includes("example.com")) fail(page, "still mentions example.com; set site.url in content/site.ts");
    }

    const scripts = new Set(
      tags(html, "script")
        .map((tag) => attr(tag, "src"))
        .filter((src) => src?.startsWith("/_astro/")),
    );
    // Scripts written into the page, but not data (structured data, the
    // speculation rules).
    const inline = [...html.matchAll(/<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g)]
      .filter(([, attributes]) => !/type="(application\/ld\+json|speculationrules)"/.test(attributes))
      .map(([, , code]) => code)
      .join("\n");
    const kb =
      ([...scripts].reduce((sum, src) => sum + gzipSize(path.join(dir, src.split("?")[0])), 0) +
        zlib.gzipSync(inline).length) /
      1024;
    if (kb > largest.kb) largest = { page, kb };
    if (kb > JS_BUDGET_KB)
      fail(page, `loads ${kb.toFixed(0)} kB of compressed JavaScript; the budget is ${JS_BUDGET_KB} kB`);
  }

  const recorded = fs.existsSync(FINGERPRINT_FILE) ? fs.readFileSync(FINGERPRINT_FILE, "utf8").trim() : null;
  if (recorded !== resumeFingerprint(dir)) {
    fail(
      "/about.html",
      "the résumé changed since public/resume.pdf was made. Run `npm run resume && npm run build`, and commit the new PDF and scripts/resume.fingerprint",
    );
  }

  if (problems.length > 0) {
    throw new Error(
      `${problems.length} problem${problems.length === 1 ? "" : "s"} in the built site:\n\n${problems.map((problem) => `  ${problem}`).join("\n")}\n`,
    );
  }

  return `${pages.length} pages OK. Heaviest JavaScript: ${largest.page} at ${largest.kb.toFixed(0)} of ${JS_BUDGET_KB} kB.`;
}
