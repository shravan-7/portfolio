import Link from "next/link";
import { formatDate, type Post } from "@/lib/posts";
import { Arrow } from "@/components/Arrow";

export function PostList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return <p className="empty">Nothing published yet.</p>;
  }
  return (
    <ul className="rows">
      {posts.map((post) => (
        <li key={post.slug} data-tags={post.tags.join("|")}>
          <Link className="row" href={`/blog/${post.slug}`}>
            <time className="row-meta" dateTime={post.date}>
              {formatDate(post.date)}
            </time>
            <span className="row-main">
              <strong>
                {post.title}
                <Arrow />
              </strong>
              <span>{post.summary}</span>
              <span className="row-note">{post.minutes} min read</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
