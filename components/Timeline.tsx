import Link from "next/link";
import type { Work } from "@/lib/work";
import { Arrow } from "@/components/Arrow";
import { Sketch } from "@/components/Sketch";

// Every entry on the Work page, newest first, with its role and stack. An
// entry with a story keeps its points for the story and links to it, and
// shows its drawing, on every screen; the others list their points here.
export function Timeline({ work }: { work: Work[] }) {
  return (
    <ol className="work-list">
      {work.map((entry) => {
        const href = entry.markdown ? `/work/${entry.slug}` : null;
        return (
          <li key={entry.slug} className="work-item" id={entry.slug}>
            <div className="work-head">
              <h2>{href ? <Link href={href}>{entry.title}</Link> : entry.title}</h2>
              <span className="row-end">{entry.year}</span>
            </div>
            <p className="work-meta">
              {entry.place} · {entry.when} · {entry.role}
            </p>
            {entry.sketch && <Sketch name={entry.sketch} />}
            <p>{entry.summary}</p>
            {!href && entry.points.length > 0 && (
              <ul className="points">
                {entry.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
            <p className="stack">{entry.stack.join(" · ")}</p>
            {href && (
              <Link className="more" href={href} aria-label={`Read the full story: ${entry.headline}`}>
                Read the full story <Arrow />
              </Link>
            )}
          </li>
        );
      })}
    </ol>
  );
}
