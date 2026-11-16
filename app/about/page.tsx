import type { Metadata } from "next";
import Link from "next/link";
import { LAYERS, site } from "@/content/site";
import { Arrow } from "@/components/Arrow";
import { ContactLinks } from "@/components/ContactLinks";
import { FileText, ICON, MapPin } from "@/components/icons";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, ${site.role.toLowerCase()}.`,
};

export default function About() {
  return (
    <section className="page">
      <h1>About</h1>

      <div className="split">
        <div>
          <div className="prose">
            {site.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <section className="part">
            <h2>What I work with</h2>
            <dl className="pairs layered">
              {LAYERS.map((layer) => (
                <div key={layer.id}>
                  <dt>{layer.label}</dt>
                  <dd>{site.tools[layer.id].join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="part">
            <h2>Where I have worked</h2>
            <dl className="pairs">
              {site.experience.map((job) => (
                <div key={job.company + job.period}>
                  <dt>{job.period}</dt>
                  <dd>
                    {job.title}, {job.company}
                  </dd>
                </div>
              ))}
            </dl>
            <Link className="more" href="/resume">
              Full résumé <Arrow />
            </Link>
          </section>
        </div>

        <aside className="side" aria-label="At a glance">
          <p className="side-fact">
            <MapPin {...ICON} />
            {site.location}
          </p>
          <p>{site.availability}</p>
          <ContactLinks />
          <ul className="links">
            <li>
              <Link href="/resume">
                <FileText {...ICON} />
                Résumé
              </Link>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
