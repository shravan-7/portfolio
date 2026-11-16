import Link from "next/link";
import type { Project } from "@/lib/projects";
import { Arrow } from "@/components/Arrow";
import { LayerMarks } from "@/components/LayerMarks";

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="rows">
      {projects.map((project) => (
        <li key={project.slug}>
          <Link className="row project-row" href={`/projects/${project.slug}`}>
            <span className="row-meta">{project.year}</span>
            <span className="row-main">
              <strong>
                {project.title}
                <Arrow />
              </strong>
              <span>{project.summary}</span>
            </span>
            <LayerMarks project={project} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
