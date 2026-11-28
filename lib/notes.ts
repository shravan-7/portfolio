import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { readingMinutes } from "@/lib/markdown";

const NOTES_DIR = path.join(process.cwd(), "content", "notes");

export type Note = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  // How the problem was found and the fix checked, in a line.
  evidence?: string;
  minutes: number;
  draft: boolean;
  markdown: string;
};

function readNote(file: string): Note {
  const slug = file.replace(/\.md$/, "");
  const { data, content } = matter(fs.readFileSync(path.join(NOTES_DIR, file), "utf8"));
  if (!data.title || !data.date || !data.summary) {
    throw new Error(`content/notes/${file} needs a title, a date and a summary in its front matter.`);
  }
  return {
    slug,
    title: String(data.title),
    date: new Date(data.date).toISOString().slice(0, 10),
    summary: String(data.summary),
    evidence: data.evidence ? String(data.evidence) : undefined,
    minutes: readingMinutes(content),
    draft: data.draft === true,
    markdown: content,
  };
}

// Published notes, newest first. A note with `draft: true` is left out everywhere.
export function getNotes(): Note[] {
  return fs
    .readdirSync(NOTES_DIR)
    .filter((file) => file.endsWith(".md"))
    .map(readNote)
    .filter((note) => !note.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

// Addresses to build for /notes/[slug]. A static export must build at least
// one, so with nothing published it builds a single "not found" page.
export function noteParams() {
  const notes = getNotes();
  return notes.length > 0 ? notes.map((note) => ({ slug: note.slug })) : [{ slug: "none" }];
}

export function getNote(slug: string): Note | undefined {
  return getNotes().find((note) => note.slug === slug);
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
