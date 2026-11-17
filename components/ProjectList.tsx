import Link from "next/link";
import type { Project } from "@/lib/projects";
import { Arrow } from "@/components/Arrow";
import { LayerMarks } from "@/components/LayerMarks";

// `lit` lights the layer marks row by row as the page arrives.
export function ProjectList({ projects, lit = false }: { projects: Project[]; lit?: boolean }) {
  return (
    <ul className="rows">
      {projects.map((project, row) => (
        <li key={project.slug} data-tags={project.stack.join("|")}>
          <Link className="row project-row" href={`/projects/${project.slug}`}>
            <span className="row-meta">{project.year}</span>
            <span className="row-main">
              <strong>
                {project.title}
                <Arrow />
              </strong>
              <span>{project.summary}</span>
            </span>
            <LayerMarks project={project} litAfter={lit ? 0.4 + row * 0.08 : undefined} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
