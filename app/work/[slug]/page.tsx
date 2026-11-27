import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { readingMinutes, renderMarkdown, sections } from "@/lib/markdown";
import { getStories } from "@/lib/work";
import { site } from "@/content/site";
import { Arrow } from "@/components/Arrow";
import { Closing } from "@/components/Closing";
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
  const markdown = story.markdown ?? "";
  const contents = sections(markdown);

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
        {/* The margin beside the heading on a wide screen: the facts, then
            the sections to jump to. On a phone the facts are one line under
            the heading, and the sections are left out. */}
        <div className="head-margin">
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
              <div>
                <dt>Length</dt>
                <dd>{readingMinutes(markdown)} min read</dd>
              </div>
            </dl>
          </aside>
          {contents.length > 2 && (
            <nav className="contents" aria-label="On this page">
              <p className="contents-label">On this page</p>
              <ol>
                {contents.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>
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

      <Prose html={await renderMarkdown(markdown)} />

      <dl className="built-with">
        <dt>Built with</dt>
        <dd className="stack">{story.stack.join(" · ")}</dd>
      </dl>

      <Closing heading="Have something like this to build?" text={site.offerClose} />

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
