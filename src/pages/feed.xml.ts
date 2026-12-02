import { site } from "@/content/site";
import { renderForFeed } from "@/lib/markdown";
import { getNotes } from "@/lib/notes";

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// The whole note, as HTML a feed reader can show. "]]>" would end the
// section early, so it is split across two.
const cdata = (html: string) => `<![CDATA[${html.replaceAll("]]>", "]]]]><![CDATA[>")}]]>`;

// The notes, newest first, for feed readers: each with its summary and the
// whole note, so it can be read without leaving the reader.
export function GET() {
  const items = getNotes()
    .map((note) => {
      const address = `${site.url}/notes/${note.slug}`;
      return `    <item>
      <title>${escape(note.title)}</title>
      <link>${address}</link>
      <guid>${address}</guid>
      <pubDate>${new Date(note.date).toUTCString()}</pubDate>
      <description>${escape(note.summary)}</description>
      <content:encoded>${cdata(renderForFeed(note.markdown, address))}</content:encoded>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(site.name)}: notes</title>
    <link>${site.url}/notes</link>
    <atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml"/>
    <description>Notes by ${escape(site.name)} on how things actually work.</description>
    <language>en-gb</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
