// Serves the built site in out/ the way Cloudflare Pages does: clean
// addresses (/about serves about.html) and the 404 page for anything else.
// Used by `npm start` and by the browser tests.

import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const OUT = path.resolve("out");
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

function resolve(urlPath) {
  const file = path.join(OUT, path.normalize(decodeURIComponent(urlPath)));
  if (!file.startsWith(OUT)) return null;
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
    const body = file ?? path.join(OUT, "404.html");
    // Link preview images are written without a file extension.
    const type = body.endsWith("opengraph-image") ? "image/png" : TYPES[path.extname(body)];
    response.writeHead(status, { "Content-Type": type ?? "application/octet-stream" });
    fs.createReadStream(body).pipe(response);
  })
  .listen(PORT, () => console.log(`Serving out/ at http://localhost:${PORT}`));
