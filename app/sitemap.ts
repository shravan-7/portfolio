import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getNotes } from "@/lib/notes";
import { getStories } from "@/lib/work";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/work",
    "/notes",
    "/about",
    ...getStories().map((story) => `/work/${story.slug}`),
    ...getNotes().map((note) => `/notes/${note.slug}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
