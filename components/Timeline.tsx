import Link from "next/link";
import type { Work } from "@/lib/work";
import { Arrow } from "@/components/Arrow";
import { Sketch } from "@/components/Sketch";

// The dated entries. On the home page each is one line; on the Work page each
// carries its role, points and stack. Notes and drawings sit in the margin.
export function Timeline({ work, full = false }: { work: Work[]; full?: boolean }) {
  const Heading = full ? "h2" : "h3";
  return (
    <ol className={full ? "entries full" : "entries"}>
      {work.map((entry) => {
        const href = entry.markdown ? `/work/${entry.slug}` : null;
        const read = full ? "Read the full story" : "Read the story";
        return (
          <li key={entry.slug} className="entry" id={full ? entry.slug : undefined}>
            <p className="entry-date">{entry.year}</p>
            <div className="entry-main">
              <Heading className="entry-title">
                {href ? <Link href={href}>{entry.title}</Link> : entry.title}
              </Heading>
              {full ? (
                <>
                  <p className="entry-meta">
                    {entry.place} · {entry.when} · {entry.role}
                  </p>
                  <p>{entry.summary}</p>
                  {entry.points.length > 0 && (
                    <ul className="entry-points">
                      {entry.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                  <p className="stack">{entry.stack.join(" · ")}</p>
                </>
              ) : (
                <p>{entry.short}</p>
              )}
              {href && (
                <Link className="read" href={href} aria-label={`${read}: ${entry.headline}`}>
                  {read}
                  <Arrow />
                </Link>
              )}
            </div>
            {/* A plain div, not an aside: outside a section an aside is a
                landmark, and one per entry would crowd the page's landmarks. */}
            {(entry.margin || entry.sketch) && (
              <div className="margin-note">
                {entry.sketch && <Sketch name={entry.sketch} />}
                {entry.margin && <p>{entry.margin}</p>}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
