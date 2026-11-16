import type { Metadata } from "next";
import { LAYERS, site } from "@/content/site";
import { ContactLinks } from "@/components/ContactLinks";
import { Download, ICON, MapPin } from "@/components/icons";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${site.name}, ${site.role.toLowerCase()}.`,
};

export default function Resume() {
  return (
    <section className="page resume">
      <h1>Résumé</h1>
      <p className="lede">
        {site.name}, {site.role.toLowerCase()}.
      </p>

      <div className="split">
        <div>
          <section className="part">
            <h2>Experience</h2>
            {site.experience.map((job) => (
              <div className="entry" key={job.company + job.period}>
                <p className="entry-when">{job.period}</p>
                <div>
                  <h3>
                    {job.title}, {job.company}
                  </h3>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </section>

          <section className="part">
            <h2>Skills</h2>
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
            <h2>Education</h2>
            {site.education.map((item) => (
              <div className="entry" key={item.school}>
                <p className="entry-when">{item.period}</p>
                <div>
                  <h3>{item.school}</h3>
                  <p>{item.degree}</p>
                </div>
              </div>
            ))}
          </section>
        </div>

        <aside className="side" aria-label="Contact details">
          {site.resumePdf && (
            <a className="button" href={site.resumePdf} download>
              <Download {...ICON} />
              Download PDF
            </a>
          )}
          <p className="side-fact">
            <MapPin {...ICON} />
            {site.location}
          </p>
          <ContactLinks full />
        </aside>
      </div>
    </section>
  );
}
