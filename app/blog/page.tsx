import type { Metadata } from "next";
import { site } from "@/content/site";
import { getPosts } from "@/lib/posts";
import { PostList } from "@/components/PostList";
import { ICON, Rss } from "@/components/icons";

export const metadata: Metadata = {
  title: "Blog",
  description: `Writing by ${site.name} on building software.`,
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};

export default function Blog() {
  return (
    <section className="page">
      <h1>Blog</h1>
      <p className="lede">Notes on building software, newest first.</p>
      <a className="more feed" href="/feed.xml">
        <Rss {...ICON} />
        RSS feed
      </a>
      <PostList posts={getPosts()} />
    </section>
  );
}
