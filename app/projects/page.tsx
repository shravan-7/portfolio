import type { Metadata } from "next";
import { site } from "@/content/site";
import { getProjects } from "@/lib/projects";
import { ProjectList } from "@/components/ProjectList";

export const metadata: Metadata = {
  title: "Projects",
  description: `Projects by ${site.name}, with the layers of the stack built on each.`,
};

export default function Projects() {
  return (
    <section className="page">
      <h1>Projects</h1>
      <p className="lede">
        Each project lists the four layers of the stack. The lit ones are the layers I built.
      </p>
      <ProjectList projects={getProjects()} lit />
    </section>
  );
}
