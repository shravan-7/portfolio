import Link from "next/link";
import { site } from "@/content/site";
import { formatDate, getNotes } from "@/lib/notes";
import { getWork, type Work } from "@/lib/work";
import { Arrow } from "@/components/Arrow";
import { CopyEmail } from "@/components/CopyEmail";
import { Sketch } from "@/components/Sketch";

export default function Home() {
  const work = getWork();
  const stories = work.filter((entry) => entry.markdown);
  const rest = work.filter((entry) => !entry.markdown);
  const [latest] = getNotes();
  const lines = site.headline.split(/(?<=,) /);
  const longest = Math.max(...lines.map((line) => line.length));

  return (
    <div className="sheet plain">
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
        <p className="opening-who">
          {site.role} · {site.place} · {site.reach}
        </p>
        <p className="opening-intro">{site.intro}</p>
        <p className="opening-status">
          {site.status}{" "}
          <a className="write" href={`mailto:${site.email}`}>
            Write to me <Arrow />
          </a>
        </p>
      </section>

      <section className="part" aria-labelledby="work">
        <h2 id="work">Work</h2>
        <ol className="features">
          {stories.map((story) => (
            <Feature key={story.slug} story={story} />
          ))}
        </ol>

        <h3 className="brief-heading">Other work</h3>
        <ol className="brief">
          {rest.map((entry) => (
            <li key={entry.slug}>
              <Link className="brief-row" href={`/work#${entry.slug}`}>
                <span className="brief-date">{entry.year}</span>
                <span className="brief-title">{entry.title}</span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="part-more">
          <Link href="/work">
            All work, in detail <Arrow />
          </Link>
        </p>
      </section>

      <section className="part build" aria-labelledby="build">
        <h2 id="build">Have something to build?</h2>
        <div className="part-body">
          <p>
            Alongside my job I take on a few projects: first versions of products, backends and APIs, and
            getting to production safely.{" "}
            <Link className="read" href="/about#work-with-me">
              How I can help <Arrow />
            </Link>
          </p>
          <p className="offer-actions">
            <a className="write big" href={`mailto:${site.email}`}>
              {site.email} <Arrow />
            </a>
            <CopyEmail />
          </p>
        </div>
      </section>

      {latest && (
        <section className="part" aria-labelledby="latest">
          <h2 id="latest">Latest note</h2>
          <ol className="brief">
            <li>
              <Link className="brief-row" href={`/notes/${latest.slug}`}>
                <time className="brief-date" dateTime={latest.date}>
                  {formatDate(latest.date)}
                </time>
                <span className="brief-title">{latest.title}</span>
              </Link>
            </li>
          </ol>
        </section>
      )}
    </div>
  );
}

// A story on the home page: what it is and a way in, beside its drawing and
// the one note worth keeping from the margin.
function Feature({ story }: { story: Work }) {
  const href = `/work/${story.slug}`;
  const picture = story.sketch ? (
    <Sketch name={story.sketch} />
  ) : story.image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="feature-shot"
      src={story.image.small?.src ?? story.image.src}
      alt={story.image.alt}
      width={story.image.small?.width ?? story.image.width}
      height={Math.round(
        ((story.image.small?.width ?? story.image.width) * story.image.height) / story.image.width,
      )}
      loading="lazy"
    />
  ) : null;

  return (
    <li className="feature">
      <div className="feature-text">
        <h3 className="feature-title">
          <Link href={href}>{story.title}</Link>
        </h3>
        <p className="feature-date">{story.year}</p>
        <p>{story.short}</p>
        <Link className="read" href={href} aria-label={`Read the story: ${story.headline}`}>
          Read the story <Arrow />
        </Link>
      </div>
      {picture && (
        <div className="feature-figure">
          {picture}
          {story.margin && <p className="feature-note">{story.margin}</p>}
        </div>
      )}
    </li>
  );
}
