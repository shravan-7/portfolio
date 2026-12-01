import type { APIRoute } from "astro";
import { formatDate, getNotes, type Note } from "@/lib/notes";
import { ogImage } from "../../../lib/og";

export function getStaticPaths() {
  return getNotes().map((note) => ({ params: { slug: note.slug }, props: { note } }));
}

// A note's link preview: its title and date.
export const GET: APIRoute = ({ props }) => {
  const { note } = props as { note: Note };
  return ogImage({ title: note.title, note: `A note · ${formatDate(note.date)} · ${note.minutes} min read` });
};
