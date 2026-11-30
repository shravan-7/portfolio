import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { readingMinutes, renderMarkdown, sections } from "@/lib/markdown";
import { getStories } from "@/lib/work";
import { site } from "@/content/site";
import { Arrow } from "@/components/Arrow";
import { Closing } from "@/components/Closing";
import { ContentsSpy } from "@/components/ContentsSpy";
import { ChevronDown, ICON } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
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
  const next = stories[index + 1];
  const markdown = story.markdown ?? "";
  const contents = sections(markdown);
  const list = (
    <ol>
      {contents.map((section) => (
        <li key={section.id}>
          <a href={`#${section.id}`}>{section.text}</a>
        </li>
      ))}
    </ol>
  );

  return (
    <article className="page story">
      {contents.length > 2 && (
        <div className="contents-rail">
          <nav className="contents" aria-label="On this page">
            <p className="contents-label">On this page</p>
            {list}
          </nav>
          <ContentsSpy />
        </div>
      )}
      <header className="page-head">
        <p className="back">
          <Link href={`/work#${story.slug}`}>
            <Arrow back />
            Work
          </Link>
        </p>
        <h1>{story.headline}</h1>
        <p className="facts-line" aria-label="About this work">
          <span>{story.place}</span> <span>{story.when}</span> <span>{story.role}</span>{" "}
          <span>{readingMinutes(markdown)} min read</span>
        </p>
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
        {/* Narrower than the rail needs, a long story folds the same list
            away under its summary, so the sections are one tap from the top. */}
        {contents.length >= 5 && (
          <details className="contents-fold">
            <summary>
              On this page
              <ChevronDown {...ICON} />
            </summary>
            <nav aria-label="On this page">
              {list}
            </nav>
          </details>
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
            // The reading column: 38rem at most, the full width less the
            // page edges on a phone.
            sizes={story.image.small ? "(min-width: 44rem) 38rem, calc(100vw - 2.5rem)" : undefined}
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

      <p className="next">
        {next ? (
          <Link href={`/work/${next.slug}`}>
            {/* The name the lists use, so it reads as the entry it is. */}
            Next: {next.title} <Arrow />
          </Link>
        ) : (
          <Link href="/work">
            All work <Arrow />
          </Link>
        )}
      </p>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: story.headline,
          description: story.summary,
          url: `${site.url}/work/${story.slug}`,
          image: `${site.url}/work/${story.slug}/opengraph-image`,
          author: { "@type": "Person", name: site.name, url: site.url },
        }}
      />
    </article>
  );
}
