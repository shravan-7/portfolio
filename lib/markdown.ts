import fs from "node:fs";
import path from "node:path";
import { Marked, type Tokens } from "marked";
import {
  bundledLanguages,
  createCssVariablesTheme,
  createHighlighter,
  type BundledLanguage,
  type Highlighter,
} from "shiki";

// Token colours come from the --code-* variables in src/styles/global.css.
const theme = createCssVariablesTheme({ name: "site", variablePrefix: "--code-", fontStyle: false });

let highlighter: Promise<Highlighter> | undefined;

const escape = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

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

// The arrow that marks a link to another site, as src/components/OutLink.astro
// draws it.
const OUT_ARROW =
  '<svg class="out-arrow" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';

const marked = new Marked({
  async: true,
  async walkTokens(token) {
    if (token.type === "code") {
      (token as CodeToken).highlighted = await highlight(token.text, token.lang?.split(/\s/)[0]);
    }
  },
  renderer: {
    heading({ tokens, depth, text }) {
      return `<h${depth} id="${anchor(text)}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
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
      return `<div class="code"><button type="button" class="copy">Copy</button>${pre}</div>\n`;
    },
    // An image on its own line becomes a figure; its "title" is the caption.
    // An image whose address is "diagram:name" is the drawing in
    // content/diagrams/name.svg, inlined so it can follow the theme.
    paragraph({ tokens }) {
      const [only] = tokens;
      if (tokens.length !== 1 || only.type !== "image") return false;
      const caption = only.title ? `<figcaption>${escape(only.title)}</figcaption>` : "";
      if (only.href.startsWith("diagram:")) {
        return `<figure class="diagram" data-ink>${diagram(only.href.slice(8), only.text)}${caption}</figure>\n`;
      }
      // "lab:name" is the same drawing, which src/scripts/labs.ts swaps for a
      // version you can play with once the page has loaded.
      if (only.href.startsWith("lab:")) {
        const name = only.href.slice(4);
        return `<figure class="diagram" data-ink data-lab="${escape(name)}">${diagram(name, only.text)}${caption}</figure>\n`;
      }
      return `<figure><img src="${escape(only.href)}" alt="${escape(only.text)}" loading="lazy">${caption}</figure>\n`;
    },
    // A quote that starts with "margin:" is a note in the margin beside the
    // paragraph that follows it.
    blockquote({ tokens, text }) {
      const html = this.parser.parse(tokens);
      if (!/^margin:/i.test(text.trim())) return `<blockquote>${html}</blockquote>\n`;
      return `<aside class="margin-note">${html.replace(/<p>\s*margin:\s*/i, "<p>")}</aside>\n`;
    },
  },
});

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
  return marked.parse(markdown) as Promise<string>;
}

// One line of Markdown, without a paragraph around it.
export function renderInline(markdown: string) {
  return marked.parseInline(markdown) as Promise<string>;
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
