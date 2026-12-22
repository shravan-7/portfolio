import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const WORK_DIR = path.join(process.cwd(), "content", "work");

export type Sketch = "chain" | "tree" | "vault";

export type Work = {
  slug: string;
  title: string;
  // The heading of the full story; the title when it has none of its own.
  headline: string;
  year: string;
  when: string;
  place: string;
  role: string;
  short: string;
  summary: string;
  points: string[];
  stack: string[];
  // Where the code is, for an entry anyone can read.
  repo: string | null;
  sketch: Sketch | null;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    // An optional narrower copy, so phones don't download the full image.
    small: { src: string; width: number } | null;
  } | null;
  order: number;
  // The story in three lines, shown at the top of its page.
  inShort: { what: string; did: string; result: string } | null;
  // What came of it, in one short line under the entry's row on the home
  // page.
  outcome: string | null;
  // The full story, when the entry has one. Entries without a body appear
  // only in the timeline.
  markdown: string | null;
};

const text = (value: unknown) => (value == null || value === "" ? null : String(value));

function readWork(file: string): Work {
  const slug = file.replace(/\.md$/, "");
  const { data, content } = matter(fs.readFileSync(path.join(WORK_DIR, file), "utf8"));
  for (const field of ["title", "year", "when", "place", "role", "short", "summary"]) {
    if (!data[field]) throw new Error(`content/work/${file} needs "${field}" in its front matter.`);
  }
  if (data.image && !data.image.alt) {
    throw new Error(`content/work/${file} has an image without alt text.`);
  }
  if (data.inShort && !(data.inShort.what && data.inShort.did && data.inShort.result)) {
    throw new Error(`content/work/${file}: inShort needs "what", "did" and "result".`);
  }
  if (data.sketch && !["chain", "tree", "vault"].includes(data.sketch)) {
    throw new Error(`content/work/${file}: sketch must be "chain", "tree" or "vault".`);
  }
  return {
    slug,
    title: String(data.title),
    headline: String(data.headline ?? data.title),
    year: String(data.year),
    when: String(data.when),
    place: String(data.place),
    role: String(data.role),
    short: String(data.short),
    summary: String(data.summary),
    points: Array.isArray(data.points) ? data.points.map(String) : [],
    stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
    repo: text(data.repo),
    sketch: data.sketch ?? null,
    image: data.image?.src
      ? {
          src: String(data.image.src),
          alt: String(data.image.alt),
          // Reserves the right space while the image loads.
          width: Number(data.image.width ?? 1600),
          height: Number(data.image.height ?? 1000),
          small: data.image.small?.src
            ? { src: String(data.image.small.src), width: Number(data.image.small.width) }
            : null,
        }
      : null,
    order: Number(data.order ?? Infinity),
    inShort: data.inShort
      ? { what: String(data.inShort.what), did: String(data.inShort.did), result: String(data.inShort.result) }
      : null,
    outcome: text(data.outcome),
    markdown: content.trim() ? content : null,
  };
}

// The whole timeline, in the order set by `order` in each file.
export function getWork(): Work[] {
  return fs
    .readdirSync(WORK_DIR)
    .filter((file) => file.endsWith(".md"))
    .map(readWork)
    .sort((a, b) => a.order - b.order);
}

// The entries with a full story, each of which gets its own page.
export function getStories(): Work[] {
  return getWork().filter((work) => work.markdown);
}
