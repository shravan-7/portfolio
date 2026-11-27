import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { formatDate, getNotes } from "@/lib/notes";
import { getWork } from "@/lib/work";
import { Arrow } from "@/components/Arrow";
import { CopyEmail } from "@/components/CopyEmail";
import { LabSwitch } from "../LabSwitch";
import { Device, type Control } from "./Device";
import "./manual.css";

export const metadata: Metadata = {
  title: "Prototype: product manual",
  description: "A prototype of the home page as a 1960s product manual. Not part of the site.",
  robots: { index: false, follow: false },
};

export default function ManualHome() {
  const work = getWork();
  const stories = work.filter((entry) => entry.markdown);
  const [latest] = getNotes();
  const controls: Control[] = [
    ...stories.slice(0, 3).map((story, i) => ({
      n: i + 1,
      href: `/work/${story.slug}`,
      label: story.title,
    })),
    { n: 4, href: "/work", label: "All work, in detail" },
    { n: 5, href: `mailto:${site.email}`, label: "Write to me", mail: true },
  ];
  const notes: Record<number, string> = Object.fromEntries(
    stories.slice(0, 3).map((story, i) => [i + 1, story.short]),
  );
  notes[4] = "Everything since my first production app, newest first.";
  notes[5] = site.status;

  return (
    <div className="lab-manual">
      <section className="u-cover" aria-labelledby="headline">
        <div className="u-copy">
          <h1 id="headline">{site.headline}</h1>
          <p className="u-intro">{site.intro}</p>
          <p className="u-action">
            <a className="u-write" href={`mailto:${site.email}`}>
              Write to me <Arrow />
            </a>
            <span>
              {site.role} · {site.place} · {site.reach}
            </span>
          </p>
        </div>

        <figure className="u-figure">
          <Device controls={controls} status="Open to the right role" />
          <figcaption>
            <ol className="u-legend">
              {controls.map((control) => (
                <li key={control.n} data-n={control.n}>
                  <span className="u-n" aria-hidden="true">
                    {control.n}
                  </span>
                  <span>
                    {control.mail ? (
                      <a href={control.href}>{control.label}</a>
                    ) : (
                      <Link href={control.href}>{control.label}</Link>
                    )}
                    <span className="u-legend-note">{notes[control.n]}</span>
                  </span>
                </li>
              ))}
            </ol>
          </figcaption>
        </figure>
      </section>

      <section className="u-section" aria-labelledby="data">
        <h2 id="data">Technical data</h2>
        <table className="u-table">
          <thead>
            <tr>
              <th scope="col">When</th>
              <th scope="col">Work</th>
              <th scope="col">Role</th>
              <th scope="col">Built with</th>
            </tr>
          </thead>
          <tbody>
            {work.map((entry) => (
              <tr key={entry.slug}>
                <td className="u-when">{entry.year}</td>
                <td>
                  <Link href={entry.markdown ? `/work/${entry.slug}` : `/work#${entry.slug}`}>{entry.title}</Link>
                </td>
                <td className="u-soft">{entry.role}</td>
                <td className="u-soft u-stack">{entry.stack.slice(0, 4).join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="u-pair">
        {latest && (
          <section className="u-section" aria-labelledby="latest">
            <h2 id="latest">Latest note</h2>
            <p className="u-note">
              <time dateTime={latest.date}>{formatDate(latest.date)}</time>
              <Link href={`/notes/${latest.slug}`}>{latest.title}</Link>
            </p>
          </section>
        )}

        <section className="u-section" aria-labelledby="build">
          <h2 id="build">Have something to build?</h2>
          <p>
            Alongside my job I take on a few projects: first versions of products, backends and APIs, and
            getting to production safely.{" "}
            <Link href="/about#work-with-me">
              How I can help <Arrow />
            </Link>
          </p>
          <p className="offer-actions">
            <a className="u-email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <CopyEmail />
          </p>
        </section>
      </div>

      <LabSwitch current="manual" />
    </div>
  );
}
