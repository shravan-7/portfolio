import type { APIRoute } from "astro";
import { getStories, type Work } from "@/lib/work";
import { ogImage } from "../../../lib/og";

export function getStaticPaths() {
  return getStories().map((story) => ({ params: { slug: story.slug }, props: { story } }));
}

// A story's link preview: its title, with what it is and when it happened.
export const GET: APIRoute = ({ props }) => {
  const { story } = props as { story: Work };
  return ogImage({ title: story.headline, note: `${story.title} · ${story.when}` });
};
