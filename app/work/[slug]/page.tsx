import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { renderMarkdown } from "@/lib/markdown";
import { getStories } from "@/lib/work";
import { Arrow } from "@/components/Arrow";
import { Prose } from "@/components/Prose";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getStories().map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = getStories().find((s) => s.slug === slug);
  return story ? { title: story.headline, description: story.summary } : {};
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const stories = getStories();
  const index = stories.findIndex((s) => s.slug === slug);
  if (index === -1) notFound();
  const story = stories[index];
  const next = stories[(index + 1) % stories.length];

  return (
    <article className="sheet">
      <header className="page-head">
        <p className="back">
          <Link href={`/work#${story.slug}`}>
            <Arrow back />
            Work
          </Link>
        </p>
        <h1>{story.headline}</h1>
        {/* In the margin on a wide screen; one line under the heading on a
            phone. */}
        <aside className="facts story-facts" aria-label="About this work">
          <dl>
            <div>
              <dt>Where</dt>
              <dd>{story.place}</dd>
            </div>
            <div>
              <dt>When</dt>
              <dd>{story.when}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{story.role}</dd>
            </div>
          </dl>
        </aside>
        {story.inShort ? (
          <dl className="in-short">
            <div>
              <dt>What it is</dt>
              <dd>{story.inShort.what}</dd>
            </div>
            <div>
              <dt>What I did</dt>
              <dd>{story.inShort.did}</dd>
            </div>
            <div>
              <dt>What came of it</dt>
              <dd>{story.inShort.result}</dd>
            </div>
          </dl>
        ) : (
          <p className="lede">{story.short}</p>
        )}
      </header>

      {story.image && (
        <figure className="shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={story.image.src}
            srcSet={
              story.image.small
                ? `${story.image.small.src} ${story.image.small.width}w, ${story.image.src} ${story.image.width}w`
                : undefined
            }
            // The main column: about 58rem wide on a wide screen, the full
            // width less the page edges on a phone.
            sizes={story.image.small ? "(min-width: 64rem) 58rem, calc(100vw - 2.5rem)" : undefined}
            alt={story.image.alt}
            width={story.image.width}
            height={story.image.height}
            // Lazy, so pages that link here and prefetch this page don't
            // also download the screenshot.
            loading="lazy"
          />
        </figure>
      )}

      <Prose html={await renderMarkdown(story.markdown ?? "")} />

      <dl className="built-with">
        <dt>Built with</dt>
        <dd className="stack">{story.stack.join(" · ")}</dd>
      </dl>

      {next.slug !== story.slug && (
        <p className="next">
          <Link href={`/work/${next.slug}`}>
            Next: {next.headline} <Arrow />
          </Link>
        </p>
      )}
    </article>
  );
}
