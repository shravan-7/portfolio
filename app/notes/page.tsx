import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getNotes } from "@/lib/notes";
import { Arrow } from "@/components/Arrow";
import { Closing } from "@/components/Closing";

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
        {/* A plain link: the feed is a file for a reader app, not a page. */}
        <p className="feed-link">
          <a className="more" href="/feed.xml">
            Notes feed (RSS) <Arrow />
          </a>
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
      {/* The same way to write that ends every note, so the list ends on it too. */}
      <Closing
        heading="A question, or something I got wrong?"
        text="Write to me. I read everything, and I reply within a day."
      />
    </div>
  );
}
