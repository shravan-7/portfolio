import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { renderMarkdown } from "@/lib/markdown";
import { formatDate, getNote, noteParams } from "@/lib/notes";
import { Arrow } from "@/components/Arrow";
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

  return (
    <article className="sheet">
      <header className="page-head">
        <p className="back">
          <Link href="/notes">
            <Arrow back />
            Notes
          </Link>
        </p>
        <h1>{note.title}</h1>
        <p className="facts note-facts">
          <time dateTime={note.date}>{formatDate(note.date)}</time>
          <span>{note.minutes} min read</span>
        </p>
      </header>
      <Prose html={await renderMarkdown(note.markdown)} />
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
