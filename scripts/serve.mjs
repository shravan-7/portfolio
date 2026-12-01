// Serves the built site in dist/ the way Cloudflare Pages does: clean
// addresses (/about serves about.html), the 404 page for anything else, and
// the response headers in _headers. Used by the browser tests and the
// résumé PDF script.

import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const DIST = path.resolve(process.env.SITE_DIR ?? "dist");
const PORT = Number(process.env.PORT ?? 3000);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
};

// _headers: a path on its own line ("*" matches anything), then its headers,
// indented, one per line. Every rule whose path matches applies.
function readHeaders() {
  const file = path.join(DIST, "_headers");
  if (!fs.existsSync(file)) return [];
  const rules = [];
  for (const line of fs.readFileSync(file, "utf8").split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    if (!/^\s/.test(line)) {
      const pattern = line
        .trim()
        .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
        .replace(/\*/g, ".*");
      rules.push({ match: new RegExp(`^${pattern}$`), headers: {} });
    } else if (rules.length > 0) {
      const at = line.indexOf(":");
      rules.at(-1).headers[line.slice(0, at).trim()] = line.slice(at + 1).trim();
    }
  }
  return rules;
}

const RULES = readHeaders();
const headersFor = (urlPath) =>
  Object.assign({}, ...RULES.filter((rule) => rule.match.test(urlPath)).map((rule) => rule.headers));

function resolve(urlPath) {
  const file = path.join(DIST, path.normalize(decodeURIComponent(urlPath)));
  if (!file.startsWith(DIST)) return null;
  for (const candidate of [file, `${file}.html`, path.join(file, "index.html")]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  return null;
}

http
  .createServer((request, response) => {
    const urlPath = new URL(request.url ?? "/", "http://localhost").pathname;
    const file = resolve(urlPath);
    const status = file ? 200 : 404;
    const body = file ?? path.join(DIST, "404.html");
    if (!fs.existsSync(body)) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
      return;
    }
    // Link preview images are written without a file extension.
    const type = body.endsWith("opengraph-image") ? "image/png" : TYPES[path.extname(body)];
    response.writeHead(status, { "Content-Type": type ?? "application/octet-stream", ...headersFor(urlPath) });
    fs.createReadStream(body).pipe(response);
  })
  .listen(PORT, () => console.log(`Serving ${path.relative(".", DIST)}/ at http://localhost:${PORT}`));
