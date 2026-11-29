import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { renderMarkdown } from "@/lib/markdown";
import { formatDate, getNote, getNotes, noteParams } from "@/lib/notes";
import { Arrow } from "@/components/Arrow";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { Prose } from "@/components/Prose";
import { site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return noteParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return { title: "Note not found", alternates: { canonical: null } };
  return {
    title: note.title,
    description: note.summary,
    openGraph: { type: "article", publishedTime: note.date },
  };
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();
  // Newest first, so the next one along is the one written before it, and
  // after the oldest it starts again from the newest.
  const notes = getNotes();
  const next = notes[(notes.findIndex((n) => n.slug === note.slug) + 1) % notes.length];

  return (
    <article className="page">
      <header className="page-head">
        <p className="back">
          <Link href="/notes">
            <Arrow back />
            Notes
          </Link>
        </p>
        <h1>{note.title}</h1>
        <p className="facts-line">
          <time dateTime={note.date}>{formatDate(note.date)}</time> <span>{note.minutes} min read</span>
        </p>
        {note.evidence && (
          <p className="evidence">
            <span>How I know:</span> {note.evidence}
          </p>
        )}
      </header>
      <Prose html={await renderMarkdown(note.markdown)} />
      <Closing
        heading="A question, or something I got wrong?"
        text="Write to me. I read everything, and I reply within a day."
      />
      <p className="next next-pair">
        {next.slug !== note.slug && (
          <Link href={`/notes/${next.slug}`}>
            Next: {next.title} <Arrow />
          </Link>
        )}
        <Link href="/notes">
          All notes <Arrow />
        </Link>
      </p>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: note.title,
          description: note.summary,
          datePublished: note.date,
          url: `${site.url}/notes/${note.slug}`,
          image: `${site.url}/notes/${note.slug}/opengraph-image`,
          author: { "@type": "Person", name: site.name, url: site.url },
        }}
      />
    </article>
  );
}
