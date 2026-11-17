import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { readingMinutes } from "@/lib/markdown";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export type Post = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  minutes: number;
  tags: string[];
  draft: boolean;
  markdown: string;
};

function readPost(file: string): Post {
  const slug = file.replace(/\.md$/, "");
  const { data, content } = matter(fs.readFileSync(path.join(POSTS_DIR, file), "utf8"));
  if (!data.title || !data.date) {
    throw new Error(`content/posts/${file} needs a title and a date in its front matter.`);
  }
  return {
    slug,
    title: String(data.title),
    date: new Date(data.date).toISOString().slice(0, 10),
    summary: String(data.summary ?? ""),
    minutes: readingMinutes(content),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: data.draft === true,
    markdown: content,
  };
}

// Published posts, newest first. A post with `draft: true` is left out everywhere.
export function getPosts(): Post[] {
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map(readPost)
    .filter((post) => !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

// Addresses to build for /blog/[slug]. A static export must build at least
// one, so with nothing published it builds a single "not found" page.
export function postParams() {
  const posts = getPosts();
  return posts.length > 0 ? posts.map((post) => ({ slug: post.slug })) : [{ slug: "none" }];
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((post) => post.slug === slug);
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
