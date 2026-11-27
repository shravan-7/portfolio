import Link from "next/link";
import type { Work } from "@/lib/work";
import { Arrow } from "@/components/Arrow";

// Every entry on the Work page, newest first, with its role and stack. An
// entry with a story keeps its points for the story and links to it; the
// others list their points here.
export function Timeline({ work }: { work: Work[] }) {
  return (
    <ol className="entries full">
      {work.map((entry) => {
        const href = entry.markdown ? `/work/${entry.slug}` : null;
        return (
          <li key={entry.slug} className="entry" id={entry.slug}>
            {/* The meta line carries the dates too, so phones hide this. */}
            <p className="entry-date">{entry.year}</p>
            <div className="entry-main">
              <h2 className="entry-title">{href ? <Link href={href}>{entry.title}</Link> : entry.title}</h2>
              <p className="entry-meta">
                {entry.place} · {entry.when} · {entry.role}
              </p>
              <p>{entry.summary}</p>
              {!href && entry.points.length > 0 && (
                <ul className="entry-points">
                  {entry.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
              <p className="stack">{entry.stack.join(" · ")}</p>
              {href && (
                <Link className="read" href={href} aria-label={`Read the full story: ${entry.headline}`}>
                  Read the full story
                  <Arrow />
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
