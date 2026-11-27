import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { getStories } from "@/lib/work";

export const alt = "The story's title, with what it is and when it happened";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return getStories().map((story) => ({ slug: story.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getStories().find((s) => s.slug === slug);
  return ogImage({
    title: story?.headline ?? "Work",
    note: story ? `${story.title} · ${story.when}` : undefined,
  });
}
