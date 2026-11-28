import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short notes by Shravan Kumar on how things actually work, each taking one system apart.",
};

export default function NotesPage() {
  const notes = getNotes();
  return (
    <div className="page">
      <header className="page-head">
        <h1>Notes</h1>
        <p className="lede">
          How things actually work. Each note takes one thing apart. Shorter things go in{" "}
          <Link href="/til">Today I learned</Link>.
        </p>
      </header>
      {notes.length > 0 ? (
        <ol className="note-list">
          {notes.map((note) => (
            <li key={note.slug}>
              <h2>
                <Link href={`/notes/${note.slug}`}>{note.title}</Link>
              </h2>
              <p className="facts-line">
                <time dateTime={note.date}>{formatDate(note.date)}</time> <span>{note.minutes} min read</span>
              </p>
              <p>{note.summary}</p>
            </li>
          ))}
        </ol>
      ) : (
        <p className="empty">The first note is on its way.</p>
      )}
    </div>
  );
}
