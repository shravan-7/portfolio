import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { Arrow } from "@/components/Arrow";
import { ChevronDown, Download, ICON } from "@/components/icons";
import { Offer } from "@/components/Offer";
import { OffClockSketch } from "@/components/Sketch";

export const metadata: Metadata = {
  title: "About",
  description:
    "Shravan Kumar, a product engineer from Udupi: how I work, freelance work, the full résumé, and life off the clock.",
};

export default function AboutPage() {
  const { about, resume } = site;
  return (
    <div className="page about">
      <header className="page-head">
        <h1>About</h1>
        {about.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="quote-line">{about.margin}</p>
      </header>

      {/* Work first, for the founders and clients who come here deciding;
          life off the clock last. */}
      <section className="section" aria-labelledby="now">
        <h2 id="now" className="section-title">
          Now
        </h2>
        <ul className="plain-list">
          {about.now.items.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>{" "}
              {item.link && <Link href={item.link.href}>{item.link.text}</Link>}
              {item.text}
            </li>
          ))}
        </ul>
        <p className="now-updated">
          Updated {about.now.updated} · <Link href="/uses">What I build with</Link>
        </p>
      </section>

      <section className="section" aria-labelledby="how-i-work">
        <h2 id="how-i-work" className="section-title">
          How I work
        </h2>
        <ul className="plain-list">
          {about.principles.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong> {item.text}
              {/* Where it happened, so the principle can be checked. */}
              <span className="proof">
                <Link href={item.proof.href}>
                  {item.proof.text} <Arrow />
                </Link>
              </span>
            </li>
          ))}
        </ul>
        <Link className="more" href="/shaped">
          What shaped how I build <Arrow />
        </Link>
      </section>

      <Offer
        id="work-with-me"
        heading="Work with me"
        intro="I'm employed at Interas Labs and open to the right full-time role, remote or somewhere new. Alongside that, I take on a few freelance projects:"
      />

      <section className="section resume" id="resume" aria-labelledby="resume-heading">
        <h2 id="resume-heading" className="section-title">
          Résumé
        </h2>
        <p className="resume-pdf">
          <a href={site.resumePdf} download="Shravan-Kumar-resume.pdf">
            <Download {...ICON} />
            Download it as a PDF
          </a>
        </p>

        {/* Folded away: the Work page already tells most of it. Printing
            opens it (see app/layout.tsx), so the PDF and a printed page carry
            all of it. */}
        <details className="resume-full">
          <summary>
            <span className="when-closed">Show the full résumé</span>
            <span className="when-open">Hide the full résumé</span>
            <ChevronDown {...ICON} />
          </summary>

          <div className="resume-card">
            <p className="resume-name">
              {site.name} <span>({site.fullName})</span>
            </p>
            <p className="resume-line">
              {site.role} · Udupi, Karnataka, India · open to remote work and relocating
            </p>
            <p className="resume-line">
              {site.email} · github.com/shravan-7 · linkedin.com/in/csshravankumar
            </p>
          </div>

          <h3>Experience</h3>
          <ol className="entries">
            {resume.experience.map((job) => (
              <li key={job.company} className="entry">
                <p className="entry-date">{job.period}</p>
                <div className="entry-main">
                  <h4 className="entry-title">
                    {job.company}
                    <span>, {job.title}</span>
                  </h4>
                  <ul className="points">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <h3>Side project</h3>
          <ol className="entries">
            <li className="entry">
              <p className="entry-date">{resume.side.period}</p>
              <div className="entry-main">
                <p>
                  <strong>{resume.side.name}:</strong> {resume.side.text}
                </p>
              </div>
            </li>
          </ol>

          <h3>Skills</h3>
          <dl className="entries skills">
            {resume.skills.map((skill) => (
              <div key={skill.area} className="entry">
                <dt className="entry-date">{skill.area}</dt>
                <dd className="entry-main">{skill.items}</dd>
              </div>
            ))}
          </dl>

          <h3>Education</h3>
          <ol className="entries">
            {resume.education.map((item) => (
              <li key={item.school} className="entry">
                <p className="entry-date">{item.period}</p>
                <div className="entry-main">
                  <h4 className="entry-title">{item.school}</h4>
                  <p>{item.degree}</p>
                </div>
              </li>
            ))}
          </ol>
        </details>
      </section>

      <section className="section" aria-labelledby="off-the-clock">
        <h2 id="off-the-clock" className="section-title">
          Off the clock
        </h2>
        <OffClockSketch />
        <ul className="plain-list">
          {about.offClock.map((item) => (
            <li key={item.thing}>
              <strong>{item.thing}</strong> {item.rest}
            </li>
          ))}
        </ul>
        <p>{about.offClockClose}</p>
      </section>
    </div>
  );
}
