import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { formatDate, getNote, noteParams } from "@/lib/notes";

export const alt = "The note's title and date";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return noteParams();
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = getNote(slug);
  return ogImage({
    title: note?.title ?? "Notes",
    note: note && `A note · ${formatDate(note.date)} · ${note.minutes} min read`,
  });
}
