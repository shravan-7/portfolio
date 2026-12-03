import fs from "node:fs";
import path from "node:path";
import { imageMetadata } from "astro/assets/utils";
import { Marked, type Tokens } from "marked";
import {
  bundledLanguages,
  createCssVariablesTheme,
  createHighlighter,
  type BundledLanguage,
  type Highlighter,
} from "shiki";
import { site } from "@/content/site";
import { iconMarkup } from "@/src/components/icons";

// Token colours come from the --code-* variables in src/styles/global.css.
const theme = createCssVariablesTheme({ name: "site", variablePrefix: "--code-", fontStyle: false });

let highlighter: Promise<Highlighter> | undefined;

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function highlight(code: string, lang: string | undefined) {
  if (!lang || !(lang in bundledLanguages)) return `<pre><code>${escape(code)}</code></pre>`;
  highlighter ??= createHighlighter({ themes: [theme], langs: [] });
  const shiki = await highlighter;
  await shiki.loadLanguage(lang as BundledLanguage);
  return shiki.codeToHtml(code, { lang, theme: "site" });
}

// The anchor for a heading: "How it is built" becomes "how-it-is-built".
export const anchor = (text: string) =>
  text
    .toLowerCase()
    .replace(/[`*_]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

type CodeToken = Tokens.Code & { highlighted?: string };
type ImageToken = Tokens.Image & { size?: { width: number; height: number } };

// How big one of the site's own pictures is, so its space is kept while it
// loads.
async function pictureSize(href: string) {
  const file = path.join(process.cwd(), "public", href);
  if (!fs.existsSync(file)) throw new Error(`public${href} does not exist.`);
  const { width, height } = await imageMetadata(fs.readFileSync(file), file);
  return { width, height };
}

// The arrow that marks a link to another site, as src/components/OutLink.astro
// draws it.
const OUT_ARROW = iconMarkup("arrow-up-right", "out-arrow");

// The link beside a section's heading, which src/scripts/section-links.ts
// copies when it's pressed, showing the tick for a moment. It is for the
// pointer: hidden from assistive tech and the tab order, where the heading
// and the page's own address already serve.
const sectionLink = (id: string) =>
  `<a class="section-link" href="#${id}" aria-hidden="true" tabindex="-1">${iconMarkup("link", "section-link-icon")}${iconMarkup("check", "section-link-done")}</a>`;

// A drawing named in Markdown: "diagram:name", or "lab:name" for one that can
// be played with.
const drawingName = (href: string) => /^(diagram|lab):(.+)$/.exec(href)?.slice(1) as [string, string] | undefined;

// The start of a margin note, "margin:", which the note itself doesn't show.
const MARGIN = /<p>\s*margin:\s*/i;

// The page's own HTML: code highlighted with a Copy button, drawings inlined,
// links to other sites marked, and a link beside each section's heading.
const page = new Marked({
  async: true,
  async walkTokens(token) {
    if (token.type === "code") {
      (token as CodeToken).highlighted = await highlight(token.text, token.lang?.split(/\s/)[0]);
    }
    if (token.type === "image" && token.href.startsWith("/")) {
      (token as ImageToken).size = await pictureSize(token.href);
    }
  },
  renderer: {
    heading({ tokens, depth, text }) {
      const id = anchor(text);
      const link = depth === 2 ? sectionLink(id) : "";
      return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}${link}</h${depth}>\n`;
    },
    // A link to another site opens in a new tab, says so, and carries the
    // arrow; links within the site are left as they are.
    link({ href, title, tokens }) {
      if (!/^https?:\/\//.test(href)) return false;
      const titled = title ? ` title="${escape(title)}"` : "";
      return `<a class="out" href="${escape(href)}"${titled} target="_blank" rel="noopener noreferrer">${this.parser.parseInline(tokens)}${OUT_ARROW}<span class="visually-hidden"> (opens in a new tab)</span></a>`;
    },
    code(token) {
      const pre = (token as CodeToken).highlighted ?? `<pre><code>${escape(token.text)}</code></pre>`;
      return `<div class="code"><button type="button" class="copy"><span class="copy-label">Copy</span><span class="visually-hidden"> code</span></button>${pre.replace("<pre", '<pre translate="no"')}</div>\n`;
    },
    // Names and commands stay as written when a browser translates the page.
    codespan({ text }) {
      return `<code translate="no">${escape(text)}</code>`;
    },
    // An image on its own line becomes a figure; its "title" is the caption.
    // A drawing is the file in content/diagrams/name.svg, inlined so it can
    // follow the theme. A lab is the same drawing, which src/scripts/labs.ts
    // swaps for a version you can play with once the page has loaded.
    paragraph({ tokens }) {
      const [only] = tokens;
      if (tokens.length !== 1 || only.type !== "image") return false;
      const caption = only.title ? `<figcaption>${escape(only.title)}</figcaption>` : "";
      const drawing = drawingName(only.href);
      if (drawing) {
        const [kind, name] = drawing;
        const lab = kind === "lab" ? ` data-lab="${escape(name)}"` : "";
        return `<figure class="diagram" data-ink${lab}>${diagram(name, only.text)}${caption}</figure>\n`;
      }
      const size = (only as ImageToken).size;
      const space = size ? ` width="${size.width}" height="${size.height}"` : "";
      return `<figure><img src="${escape(only.href)}" alt="${escape(only.text)}"${space} loading="lazy">${caption}</figure>\n`;
    },
    // A quote that starts with "margin:" is a note in the margin beside the
    // paragraph that follows it.
    blockquote({ tokens, text }) {
      const html = this.parser.parse(tokens);
      if (!/^margin:/i.test(text.trim())) return `<blockquote>${html}</blockquote>\n`;
      return `<aside class="margin-note">${html.replace(MARGIN, "<p>")}</aside>\n`;
    },
  },
});

// The same text for a feed reader, which has none of the site's styles or
// scripts: plain code, links that work from anywhere, a margin note as a
// quote, and each drawing as its description, with a link to see it on the
// page at address.
function forFeed(address: string) {
  return new Marked({
    renderer: {
      heading({ tokens, depth }) {
        return `<h${depth}>${this.parser.parseInline(tokens)}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const titled = title ? ` title="${escape(title)}"` : "";
        return `<a href="${escape(new URL(href, site.url).href)}"${titled}>${this.parser.parseInline(tokens)}</a>`;
      },
      code(token) {
        return `<pre><code>${escape(token.text)}</code></pre>\n`;
      },
      paragraph({ tokens }) {
        const [only] = tokens;
        if (tokens.length !== 1 || only.type !== "image") return false;
        if (drawingName(only.href)) {
          return `<p><em>A drawing: ${escape(only.text)}</em> <a href="${escape(address)}">See it on the site.</a></p>\n`;
        }
        const caption = only.title ? `<figcaption>${escape(only.title)}</figcaption>` : "";
        return `<figure><img src="${escape(new URL(only.href, site.url).href)}" alt="${escape(only.text)}">${caption}</figure>\n`;
      },
      blockquote({ tokens }) {
        return `<blockquote>${this.parser.parse(tokens).replace(MARGIN, "<p>")}</blockquote>\n`;
      },
    },
  });
}

// The drawing is described once, by the image's alt text; the labels inside
// it are part of the picture. A drawing can come in two shapes: name.svg, and
// name.narrow.svg stacked for phones. CSS shows the one that fits.
function diagram(name: string, label: string) {
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error(`Diagram names are lowercase words: "${name}"`);
  const file = (suffix: string) => path.join(process.cwd(), "content", "diagrams", `${name}${suffix}.svg`);
  if (!fs.existsSync(file(""))) throw new Error(`content/diagrams/${name}.svg does not exist.`);
  if (!label.trim()) throw new Error(`The diagram ${name} needs a description as its alt text.`);
  const read = (suffix: string, shape: string) =>
    fs
      .readFileSync(file(suffix), "utf8")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<svg\b/, `<svg class="${shape}" role="img" aria-label="${escape(label)}"`)
      .trim();
  const narrow = fs.existsSync(file(".narrow")) ? read(".narrow", "narrow") : "";
  return `<div class="diagram-frame${narrow ? " two-shapes" : ""}">${read("", "wide")}${narrow}</div>`;
}

export function renderMarkdown(markdown: string) {
  return page.parse(markdown) as Promise<string>;
}

// The same, for a feed reader: address is the page the text appears on.
export function renderForFeed(markdown: string, address: string) {
  return forFeed(address).parse(markdown) as string;
}

// One line of Markdown, without a paragraph around it.
export function renderInline(markdown: string) {
  return page.parseInline(markdown) as Promise<string>;
}

// The ## sections of a page, with the ids their headings get, for a list of
// contents. Code blocks are skipped, so a "##" inside one isn't a section.
export function sections(markdown: string) {
  const outside = markdown.replace(/^```[\s\S]*?^```/gm, "");
  return [...outside.matchAll(/^## (.+)$/gm)].map(([, text]) => ({
    text: text.replace(/[`*_]/g, "").trim(),
    id: anchor(text),
  }));
}

export function readingMinutes(markdown: string) {
  return Math.max(1, Math.round(markdown.split(/\s+/).length / 220));
}
