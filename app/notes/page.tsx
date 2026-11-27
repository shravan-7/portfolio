import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getNotes } from "@/lib/notes";
import { Arrow } from "@/components/Arrow";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short notes by Shravan Kumar on how things actually work, each taking one system apart.",
};

export default function NotesPage() {
  const notes = getNotes();
  return (
    <div className="sheet plain">
      <header className="page-head">
        <h1>Notes</h1>
        <p className="lede">How things actually work. Each note takes one thing apart.</p>
      </header>
      {notes.length > 0 ? (
        <ol className="entries">
          {notes.map((note) => (
            <li key={note.slug} className="entry">
              <p className="entry-date">
                <time dateTime={note.date}>{formatDate(note.date)}</time>
                <span className="entry-minutes">{note.minutes} min read</span>
              </p>
              <div className="entry-main">
                <h2 className="entry-title">
                  <Link href={`/notes/${note.slug}`}>{note.title}</Link>
                </h2>
                <p>{note.summary}</p>
                <Link className="read" href={`/notes/${note.slug}`} aria-label={`Read the note: ${note.title}`}>
                  Read the note <Arrow />
                </Link>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <p className="empty">The first note is on its way.</p>
      )}
    </div>
  );
}
