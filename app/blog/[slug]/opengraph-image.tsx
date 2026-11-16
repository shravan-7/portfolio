import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { formatDate, getPost, getPosts } from "@/lib/posts";

export const alt = "Post title and date";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return ogImage({
    title: post?.title ?? "Blog",
    note: post && `${formatDate(post.date)}  ·  ${post.minutes} min read`,
  });
}
