import { site } from "@/content/site";
import { getNotes } from "@/lib/notes";

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// The notes, newest first, for feed readers.
export function GET() {
  const items = getNotes()
    .map(
      (note) => `    <item>
      <title>${escape(note.title)}</title>
      <link>${site.url}/notes/${note.slug}</link>
      <guid>${site.url}/notes/${note.slug}</guid>
      <pubDate>${new Date(note.date).toUTCString()}</pubDate>
      <description>${escape(note.summary)}</description>
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escape(site.name)}: notes</title>
    <link>${site.url}/notes</link>
    <description>Notes by ${escape(site.name)} on how things actually work.</description>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
