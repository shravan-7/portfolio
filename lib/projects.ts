import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { LAYERS, type LayerId } from "@/content/site";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  role: string;
  stack: string[];
  // What you built in each layer; null for a layer you did not work on.
  built: Record<LayerId, string | null>;
  image: { src: string; alt: string; caption: string | null; width: number; height: number } | null;
  liveUrl: string | null;
  repoUrl: string | null;
  order: number;
  markdown: string;
};

const text = (value: unknown) => (value == null || value === "" ? null : String(value));

function readProject(file: string): Project {
  const slug = file.replace(/\.md$/, "");
  const { data, content } = matter(fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8"));
  if (!data.title || !data.summary) {
    throw new Error(`content/projects/${file} needs a title and a summary in its front matter.`);
  }
  if (data.image && !data.image.alt) {
    throw new Error(`content/projects/${file} has an image without alt text.`);
  }
  return {
    slug,
    title: String(data.title),
    summary: String(data.summary),
    year: String(data.year ?? ""),
    role: String(data.role ?? ""),
    stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
    built: Object.fromEntries(
      LAYERS.map((layer) => [layer.id, text(data.built?.[layer.id])]),
    ) as Project["built"],
    image: data.image?.src
      ? {
          src: String(data.image.src),
          alt: String(data.image.alt),
          caption: text(data.image.caption),
          // Reserves the right space while the image loads.
          width: Number(data.image.width ?? 1600),
          height: Number(data.image.height ?? 1000),
        }
      : null,
    liveUrl: text(data.liveUrl),
    repoUrl: text(data.repoUrl),
    order: Number(data.order ?? Infinity),
    markdown: content,
  };
}

// Sorted by `order` in the front matter, then newest first.
export function getProjects(): Project[] {
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map(readProject)
    .sort((a, b) => a.order - b.order || b.year.localeCompare(a.year));
}
