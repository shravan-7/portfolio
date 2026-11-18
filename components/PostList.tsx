import Link from "next/link";
import { formatDate, type Post } from "@/lib/posts";
import { Arrow } from "@/components/Arrow";
import { Shared } from "@/components/Shared";

export function PostList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return <p className="empty">Nothing published yet.</p>;
  }
  return (
    <ul className="rows">
      {posts.map((post) => (
        <li key={post.slug} data-tags={post.tags.join("|")}>
          <div className="row">
            <time className="row-meta" dateTime={post.date}>
              {formatDate(post.date)}
            </time>
            <span className="row-main">
              <strong>
                <Link className="row-link" href={`/blog/${post.slug}`} transitionTypes={[`post-${post.slug}`]}>
                  <Shared name={`post-${post.slug}`}>{post.title}</Shared>
                  <Arrow />
                </Link>
              </strong>
              <span>{post.summary}</span>
              <span className="row-note">{post.minutes} min read</span>
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
