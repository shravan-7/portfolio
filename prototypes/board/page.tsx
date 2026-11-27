import type { Metadata } from "next";
import Link from "next/link";
import { Kalam } from "next/font/google";
import { site } from "@/content/site";
import { formatDate, getNotes } from "@/lib/notes";
import { getWork } from "@/lib/work";
import { Arrow } from "@/components/Arrow";
import { CopyEmail } from "@/components/CopyEmail";
import { LabSwitch } from "../LabSwitch";
import { Board } from "./Board";
import "./board.css";

// The marker hand of the board.
const hand = Kalam({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-hand" });

export const metadata: Metadata = {
  title: "Prototype: whiteboard",
  description: "A prototype of the home page as a system-design whiteboard. Not part of the site.",
  robots: { index: false, follow: false },
};

export default function BoardHome() {
  const work = getWork();
  const stories = work.filter((entry) => entry.markdown);
  const rest = work.filter((entry) => !entry.markdown);
  const [latest] = getNotes();

  return (
    <div className={`lab-board ${hand.variable}`}>
      <section className="b-hero" aria-labelledby="headline">
        <h1 id="headline">{site.headline}</h1>
        <p className="b-intro">{site.intro}</p>
        <p className="b-action">
          <a className="b-write" href={`mailto:${site.email}`}>
            Write to me <Arrow />
          </a>
          <span>
            {site.role} · {site.place} · {site.status}
          </span>
        </p>
      </section>

      <section className="b-canvas" aria-labelledby="board-title">
        <h2 id="board-title" className="b-canvas-title">
          What I work on, roughly
        </h2>
        <p className="b-canvas-hint">Every box opens the story behind it.</p>
        <div className="b-scroll" tabIndex={0} aria-label="The board; scroll sideways on small screens">
          <Board />
        </div>
      </section>

      <section className="b-section" aria-labelledby="stories">
        <h2 id="stories">The stories</h2>
        <ul className="b-stories">
          {stories.map((story) => (
            <li key={story.slug}>
              <p className="b-date">{story.year}</p>
              <h3>
                <Link href={`/work/${story.slug}`}>{story.title}</Link>
              </h3>
              <p>{story.short}</p>
            </li>
          ))}
        </ul>

        <h3 className="b-also">Also on the board</h3>
        <ol className="b-brief">
          {rest.map((entry) => (
            <li key={entry.slug}>
              <Link href={`/work#${entry.slug}`}>{entry.title}</Link>
              <span className="b-date">{entry.year}</span>
            </li>
          ))}
          {latest && (
            <li>
              <Link href={`/notes/${latest.slug}`}>Note: {latest.title}</Link>
              <span className="b-date">{formatDate(latest.date)}</span>
            </li>
          )}
        </ol>
      </section>

      <section className="b-section b-build" aria-labelledby="build">
        <h2 id="build">Have something to build?</h2>
        <p>
          Alongside my job I take on a few projects: first versions of products, backends and APIs, and
          getting to production safely.{" "}
          <Link href="/about#work-with-me">
            How I can help <Arrow />
          </Link>
        </p>
        <p className="offer-actions">
          <a className="b-email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <CopyEmail />
        </p>
      </section>

      <LabSwitch current="board" />
    </div>
  );
}
