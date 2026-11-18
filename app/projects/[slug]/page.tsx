import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LAYERS } from "@/content/site";
import { outline, renderMarkdown } from "@/lib/markdown";
import { getProjects } from "@/lib/projects";
import { Arrow } from "@/components/Arrow";
import { ArrowUpRight, GithubIcon, ICON } from "@/components/icons";
import { NextLink } from "@/components/NextLink";
import { Shared } from "@/components/Shared";
import { Prose } from "@/components/Prose";
import { Toc } from "@/components/Toc";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjects().find((p) => p.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const projects = getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const sections = [{ id: "what-i-built", text: "What I built" }, ...outline(project.markdown)];

  return (
    <article className="page">
      <Link className="back" href="/projects" transitionTypes={[`project-${project.slug}`]}>
        <Arrow />
        Projects
      </Link>
      <h1>
        <Shared name={`project-${project.slug}`}>{project.title}</Shared>
      </h1>
      <p className="lede">{project.summary}</p>

      {project.image && (
        <figure className="shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            fetchPriority="high"
          />
          {project.image.caption && <figcaption>{project.image.caption}</figcaption>}
        </figure>
      )}

      <div className="split facts-first">
        <div>
          <section className="part">
            <h2 id="what-i-built">What I built</h2>
            <ul className="layers" data-lit="" style={{ "--lit-base": "0.4s" } as React.CSSProperties}>
              {LAYERS.map((layer) => {
                const built = project.built[layer.id];
                return (
                  <li key={layer.id} className={built ? "built" : undefined}>
                    <strong>{layer.label}</strong>
                    <span>{built ?? "Not my part of this project."}</span>
                  </li>
                );
              })}
            </ul>
          </section>

          <Prose html={await renderMarkdown(project.markdown)} />
        </div>

        <aside className="side" aria-label="Project details">
          <dl>
            {project.year && (
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
            )}
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>{project.stack.join(", ")}</dd>
            </div>
          </dl>
          {(project.liveUrl || project.repoUrl) && (
            <ul className="links">
              {project.liveUrl && (
                <li>
                  <a href={project.liveUrl}>
                    <ArrowUpRight {...ICON} />
                    Visit the product
                  </a>
                </li>
              )}
              {project.repoUrl && (
                <li>
                  <a href={project.repoUrl}>
                    <GithubIcon />
                    Read the code
                  </a>
                </li>
              )}
            </ul>
          )}
          {sections.length >= 3 && <Toc entries={sections} />}
        </aside>
      </div>

      {next.slug !== project.slug && (
        <NextLink href={`/projects/${next.slug}`} title={next.title} name={`project-${next.slug}`} />
      )}
    </article>
  );
}
