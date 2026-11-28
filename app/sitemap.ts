import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getNotes } from "@/lib/notes";
import { getStories } from "@/lib/work";

export const dynamic = "force-static";

// Notes carry the date they were written. Other pages have no reliable date,
// and a wrong one is worse than none, so they go without.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/notes", "/til", "/uses", "/shaped", "/about", ...getStories().map((story) => `/work/${story.slug}`)];
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}` })),
    ...getNotes().map((note) => ({ url: `${site.url}/notes/${note.slug}`, lastModified: note.date })),
  ];
}
