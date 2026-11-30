import type { Metadata } from "next";
import Link from "next/link";
import { til } from "@/content/til";
import { renderInline } from "@/lib/markdown";
import { formatDate } from "@/lib/notes";
import { Arrow } from "@/components/Arrow";
import { Closing } from "@/components/Closing";
import { isOutside, OutLink } from "@/components/OutLink";

export const metadata: Metadata = {
  title: "Today I learned",
  description: "Short things Shravan Kumar learned the hard way, about AWS, Linux, Postgres and the web.",
};

export default async function TilPage() {
  const entries = [...til].sort((a, b) => b.date.localeCompare(a.date));
  const html = await Promise.all(entries.map((entry) => renderInline(entry.text)));
  return (
    <div className="page">
      <header className="page-head">
        <p className="back">
          <Link href="/notes">
            <Arrow back />
            Notes
          </Link>
        </p>
        <h1>Today I learned</h1>
        <p className="lede">
          Short things I learned the hard way, newest first. The longer ones become <Link href="/notes">notes</Link>.
        </p>
      </header>
      <ol className="til-list">
        {entries.map((entry, i) => (
          <li key={`${entry.date}-${i}`}>
            <time dateTime={entry.date}>{formatDate(entry.date)}</time>
            <p dangerouslySetInnerHTML={{ __html: html[i] }} />
            {entry.link &&
              (isOutside(entry.link.href) ? (
                <OutLink className="til-link" href={entry.link.href}>
                  {entry.link.text}
                </OutLink>
              ) : (
                <Link className="til-link" href={entry.link.href}>
                  {entry.link.text} <Arrow />
                </Link>
              ))}
          </li>
        ))}
      </ol>
      {/* The way to write, as at the end of every note. */}
      <Closing
        heading="A question, or something I got wrong?"
        text="Write to me. I read everything, and I reply within a day."
      />
    </div>
  );
}
