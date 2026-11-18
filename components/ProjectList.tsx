import Link from "next/link";
import type { Project } from "@/lib/projects";
import { Arrow } from "@/components/Arrow";
import { LayerMarks } from "@/components/LayerMarks";
import { Shared } from "@/components/Shared";

// The title is the link, and it stretches over the whole row, so the row is
// one target while screen readers hear a short link name.
// `lit` lights the layer marks row by row as the page arrives.
export function ProjectList({ projects, lit = false }: { projects: Project[]; lit?: boolean }) {
  return (
    <ul className="rows">
      {projects.map((project, row) => (
        <li key={project.slug} data-tags={project.stack.join("|")}>
          <div className="row project-row">
            <span className="row-meta">{project.year}</span>
            <span className="row-main">
              <strong>
                <Link
                  className="row-link"
                  href={`/projects/${project.slug}`}
                  transitionTypes={[`project-${project.slug}`]}
                >
                  <Shared name={`project-${project.slug}`}>{project.title}</Shared>
                  <Arrow />
                </Link>
              </strong>
              <span>{project.summary}</span>
            </span>
            <LayerMarks project={project} litAfter={lit ? 0.4 + row * 0.08 : undefined} />
          </div>
        </li>
      ))}
    </ul>
  );
}
