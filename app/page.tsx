import Link from "next/link";
import { site } from "@/content/site";
import { formatDate, getNotes } from "@/lib/notes";
import { getWork } from "@/lib/work";
import { Arrow } from "@/components/Arrow";
import { ComesApart } from "@/components/ComesApart";
import { CopyEmail } from "@/components/CopyEmail";
import { Follow } from "@/components/Follow";
import { LocalTime } from "@/components/LocalTime";
import { Sketch } from "@/components/Sketch";

export default function Home() {
  const work = getWork();
  const notes = getNotes();
  // "…, down to the last part." The last two words come apart.
  const words = site.headline.replace(/\.$/, "").split(" ");
  const tail = words.splice(-2).join(" ");

  return (
    <div className="page">
      <section className="home-head" aria-labelledby="headline">
        <h1 id="headline">
          {words.join(" ")} <ComesApart text={tail} />.
        </h1>
        <p className="lede">{site.intro}</p>
        <p className="status-line">
          <span>{site.status}</span>
          {/* The same place as Write to me in the header. */}
          <Link href="/about#work-with-me">
            Write to me <Arrow />
          </Link>
        </p>
        <p className="meta-line">
          <LocalTime />
          <span>
            {site.role} · {site.reach}
          </span>
        </p>
      </section>

      <section className="section" aria-labelledby="work">
        <h2 id="work" className="section-title">
          Work
        </h2>
        <Follow>
          <ol className="rows">
            {work.map((entry) => (
              <li key={entry.slug}>
                <Link className="row" href={entry.markdown ? `/work/${entry.slug}` : `/work#${entry.slug}`}>
                  <span className="row-title">
                    {entry.title}
                    {entry.markdown && <span className="tag">story</span>}
                  </span>
                  <span className="row-rule" aria-hidden="true" />
                  <span className="row-end">{entry.year}</span>
                </Link>
                {entry.sketch && (
                  <span className="peek" aria-hidden="true">
                    <Sketch name={entry.sketch} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </Follow>
      </section>

      {notes.length > 0 && (
        <section className="section" aria-labelledby="writing">
          <h2 id="writing" className="section-title">
            Writing
          </h2>
          <ol className="rows">
            {notes.map((note) => (
              <li key={note.slug}>
                <Link className="row" href={`/notes/${note.slug}`}>
                  <span className="row-title">{note.title}</span>
                  <span className="row-rule" aria-hidden="true" />
                  <time className="row-end" dateTime={note.date}>
                    {formatDate(note.date)}
                  </time>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="section" aria-labelledby="build">
        <h2 id="build" className="section-title">
          Have something to build?
        </h2>
        <p>
          Alongside my job I take on a few projects: first versions of products, backends and APIs, and
          getting to production safely. <Link href="/about#work-with-me">How I can help</Link>.
        </p>
        <p className="offer-actions">
          <a className="email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <CopyEmail />
        </p>
      </section>

      <section className="section" aria-labelledby="elsewhere">
        <h2 id="elsewhere" className="section-title">
          Elsewhere
        </h2>
        <p className="links-line">
          <a href={site.github}>GitHub</a>
          <a href={site.linkedin}>LinkedIn</a>
          <a href={site.resumePdf}>Résumé (PDF)</a>
          <Link href="/about">About me</Link>
        </p>
      </section>
    </div>
  );
}
