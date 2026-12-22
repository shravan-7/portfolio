import { shapedIsReady } from "@/content/shaped";
import { site } from "@/content/site";
import { getNotes } from "@/lib/notes";
import { getStories } from "@/lib/work";

// Every page, for search engines. Notes carry the date they were written.
// Other pages have no reliable date, and a wrong one is worse than none, so
// they go without.
export function GET() {
  const pages = [
    "",
    "/work",
    "/notes",
    "/til",
    "/uses",
    ...(shapedIsReady ? ["/shaped"] : []),
    "/about",
    ...getStories().map((story) => `/work/${story.slug}`),
  ];
  const urls = [
    ...pages.map((path) => `<url>\n<loc>${site.url}${path}</loc>\n</url>`),
    ...getNotes().map(
      (note) => `<url>\n<loc>${site.url}/notes/${note.slug}</loc>\n<lastmod>${note.date}</lastmod>\n</url>`,
    ),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
