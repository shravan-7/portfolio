import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getPosts } from "@/lib/posts";
import { getProjects } from "@/lib/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (site.url.includes("example.com")) {
    console.warn(
      "\nWARNING: site.url in content/site.ts is still the placeholder. " +
        "Set it to the real address before publishing, or the sitemap, feed and link previews will point at example.com.\n",
    );
  }
  const posts = getPosts();
  const paths = [
    "",
    "/projects",
    "/blog",
    "/about",
    "/resume",
    "/contact",
    ...getProjects().map((project) => `/projects/${project.slug}`),
    ...posts.map((post) => `/blog/${post.slug}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
