import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getPosts } from "@/lib/posts";
import { getProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/projects",
    "/blog",
    "/about",
    "/resume",
    "/contact",
    ...getProjects().map((project) => `/projects/${project.slug}`),
    ...getPosts().map((post) => `/blog/${post.slug}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
