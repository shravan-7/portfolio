import { Marked, type Tokens } from "marked";
import {
  bundledLanguages,
  createCssVariablesTheme,
  createHighlighter,
  type BundledLanguage,
  type Highlighter,
} from "shiki";

// Token colours come from the --code-* variables in app/globals.css.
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

type CodeToken = Tokens.Code & { highlighted?: string };

const marked = new Marked({
  async: true,
  async walkTokens(token) {
    if (token.type === "code") {
      (token as CodeToken).highlighted = await highlight(token.text, token.lang?.split(/\s/)[0]);
    }
  },
  renderer: {
    code(token) {
      const pre = (token as CodeToken).highlighted ?? `<pre><code>${escape(token.text)}</code></pre>`;
      return `<div class="code"><button type="button" class="copy" aria-live="polite">Copy</button>${pre}</div>\n`;
    },
    // An image on its own line becomes a figure; its "title" is the caption.
    paragraph({ tokens }) {
      const [only] = tokens;
      if (tokens.length !== 1 || only.type !== "image") return false;
      const caption = only.title ? `<figcaption>${escape(only.title)}</figcaption>` : "";
      return `<figure><img src="${escape(only.href)}" alt="${escape(only.text)}" loading="lazy">${caption}</figure>\n`;
    },
  },
});

export function renderMarkdown(markdown: string) {
  return marked.parse(markdown) as Promise<string>;
}

export function readingMinutes(markdown: string) {
  return Math.max(1, Math.round(markdown.split(/\s+/).length / 220));
}
