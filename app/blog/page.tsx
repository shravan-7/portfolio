import type { Metadata } from "next";
import { site } from "@/content/site";
import { getPosts } from "@/lib/posts";
import { countTags } from "@/lib/tags";
import { Filter } from "@/components/Filter";
import { PostList } from "@/components/PostList";
import { ICON, Rss } from "@/components/icons";

export const metadata: Metadata = {
  title: "Blog",
  description: `Writing by ${site.name} on building software.`,
};

export default function Blog() {
  const posts = getPosts();
  // Topics only become a filter once there are at least two to choose from.
  const tags = countTags(posts.map((post) => post.tags));
  return (
    <section className="page">
      <h1>Blog</h1>
      <p className="lede">Notes on building software, newest first.</p>
      {posts.length > 0 && (
        <a className="more feed" href="/feed.xml">
          <Rss {...ICON} />
          RSS feed
        </a>
      )}
      {tags.length > 1 ? (
        <Filter label="Filter by topic" tags={tags} total={posts.length} plural="posts" param="tag">
          <PostList posts={posts} />
        </Filter>
      ) : (
        <PostList posts={posts} />
      )}
    </section>
  );
}
