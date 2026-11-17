import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getPost, getPosts, postParams } from "@/lib/posts";
import { outline, renderMarkdown } from "@/lib/markdown";
import { Arrow } from "@/components/Arrow";
import { Clock, ICON, Tag } from "@/components/icons";
import { site } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { NextLink } from "@/components/NextLink";
import { Shared } from "@/components/Shared";
import { Prose } from "@/components/Prose";
import { Toc } from "@/components/Toc";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return postParams();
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
  const sections = outline(post.markdown);

  return (
    <article className="page post">
      <Link className="back" href="/blog" transitionTypes={[`post-${post.slug}`]}>
        <Arrow />
        Blog
      </Link>
      <h1>
        <Shared name={`post-${post.slug}`}>{post.title}</Shared>
      </h1>
      <p className="post-meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span>
          <Clock {...ICON} />
          {post.minutes} min read
        </span>
        {post.tags.length > 0 && (
          <span>
            <Tag {...ICON} />
            {post.tags.join(", ")}
          </span>
        )}
      </p>
      {sections.length >= 3 && <Toc entries={sections} />}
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
        <NextLink href={`/blog/${older.slug}`} title={older.title} name={`post-${older.slug}`} />
      )}
    </article>
  );
}
