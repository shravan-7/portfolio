import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getPost, getPosts } from "@/lib/posts";
import { renderMarkdown } from "@/lib/markdown";
import { Arrow } from "@/components/Arrow";
import { Clock, ICON } from "@/components/icons";
import { site } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { NextLink } from "@/components/NextLink";
import { Prose } from "@/components/Prose";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const posts = getPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const post = posts[index];
  const older = posts[index + 1];

  return (
    <article className="page post">
      <Link className="back" href="/blog">
        <Arrow />
        Blog
      </Link>
      <h1>{post.title}</h1>
      <p className="post-meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span>
          <Clock {...ICON} />
          {post.minutes} min read
        </span>
      </p>
      <Prose html={await renderMarkdown(post.markdown)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.summary,
          datePublished: post.date,
          url: `${site.url}/blog/${post.slug}`,
          author: { "@type": "Person", name: site.name, url: site.url },
        }}
      />
      {older && (
        <NextLink href={`/blog/${older.slug}`} title={older.title} />
      )}
    </article>
  );
}
