import Link from "next/link";
import { site } from "@/content/site";
import { formatDate, getNotes } from "@/lib/notes";
import { getWork } from "@/lib/work";
import { Arrow } from "@/components/Arrow";
import { Offer } from "@/components/Offer";
import { Timeline } from "@/components/Timeline";

export default function Home() {
  const work = getWork();
  const [latest] = getNotes();
  const lines = site.headline.split(/(?<=,) /);
  const longest = Math.max(...lines.map((line) => line.length));

  return (
    <div className="sheet">
      <section className="opening" aria-labelledby="headline">
        {/* One line for each half of the sentence, broken after the comma.
            The longest line's length lets CSS fit it to a phone's width. */}
        <h1 id="headline" style={{ "--chars": longest } as React.CSSProperties}>
          {lines.map((line, i) => (
            <span key={i} className="line">
              {i > 0 && " "}
              {line}
            </span>
          ))}
        </h1>
        <aside className="margin-note opening-note">
          <p>{site.currently}</p>
        </aside>
        <p className="opening-who">
          {site.role} · {site.place} · {site.reach}
        </p>
        <p className="opening-intro">{site.intro}</p>
        <p className="opening-status">
          {site.status}{" "}
          <a className="write" href={`mailto:${site.email}`}>
            Write to me <Arrow />
          </a>
          <span className="opening-email">{site.email}</span>
        </p>
      </section>

      <section className="part" aria-labelledby="work">
        <h2 id="work">Work</h2>
        <aside className="margin-note part-note">
          <p>Newest first. Most of it is under NDA, so the titles are descriptions, not names.</p>
        </aside>
        <Timeline work={work} />
        <p className="part-more">
          <Link href="/work">
            All work, in detail <Arrow />
          </Link>
        </p>
      </section>

      <Offer id="build" heading="Have something to build?" />

      {latest && (
        <section className="part" aria-labelledby="latest">
          <h2 id="latest">Latest note</h2>
          <ol className="entries">
            <li className="entry">
              <p className="entry-date">
                <time dateTime={latest.date}>{formatDate(latest.date)}</time>
              </p>
              <div className="entry-main">
                <h3 className="entry-title">
                  <Link href={`/notes/${latest.slug}`}>{latest.title}</Link>
                </h3>
                <p>{latest.summary}</p>
                <Link className="read" href={`/notes/${latest.slug}`} aria-label={`Read the note: ${latest.title}`}>
                  Read the note <Arrow />
                </Link>
              </div>
            </li>
          </ol>
        </section>
      )}
    </div>
  );
}
