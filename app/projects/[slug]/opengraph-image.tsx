import { LAYERS } from "@/content/site";
import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { getProjects } from "@/lib/projects";

export const alt = "Project title with the layers of the stack built on it";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjects().find((p) => p.slug === slug);
  return ogImage({
    title: project?.title ?? "Projects",
    marks: project && LAYERS.map((layer) => ({ label: layer.label, lit: project.built[layer.id] !== null })),
  });
}
