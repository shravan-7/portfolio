import type { Metadata } from "next";
import { site } from "@/content/site";
import { getProjects } from "@/lib/projects";
import { countTags } from "@/lib/tags";
import { Filter } from "@/components/Filter";
import { ProjectList } from "@/components/ProjectList";

export const metadata: Metadata = {
  title: "Projects",
  description: `Projects by ${site.name}, with the layers of the stack built on each.`,
};

export default function Projects() {
  const projects = getProjects();
  // Technologies shared by two or more projects; with fewer, there is nothing to filter.
  const tags = countTags(projects.map((project) => project.stack), 2);
  return (
    <section className="page">
      <h1>Projects</h1>
      <p className="lede">
        Each project lists the four layers of the stack. The lit ones are the layers I built.
      </p>
      {tags.length > 0 ? (
        <Filter label="Filter by technology" tags={tags} total={projects.length} plural="projects" param="stack">
          <ProjectList projects={projects} lit />
        </Filter>
      ) : (
        <ProjectList projects={projects} lit />
      )}
    </section>
  );
}
