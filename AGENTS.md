# AGENTS.md

Shravan Kumar's portfolio: a static Astro 7 site (TypeScript, no framework in
the browser) built into `dist/` and served by Cloudflare Pages at
<https://csshravankumar.pages.dev>. One narrow column of text; its character
is in behaviour, not decoration. The repo is `shravan-7/shravankumar`.

## Read before you start

- `README.md`: commands, adding a work entry, note, screenshot or drawing,
  remaking the résumé PDF, what the build checks, how deploys work.
- `PRODUCT.md`: before writing or changing any copy or claim. Who the site is
  for, the voice, the NDA rules, and the evidence every fact must come from.
- `DESIGN.md`: before any visual change. Its tokens, named rules and component
  entries are the design system. Its machine-readable sidecar is
  `.impeccable/design.json`, and `.impeccable/surfaces/app-page-tsx.md` is
  the brief for the pages.
- Astro's docs (<https://docs.astro.build>) before using an Astro API: Astro
  7 differs from older versions, and the package ships no guide. Its config
  types (`node_modules/astro/dist/types/public/config.d.ts`) carry the docs
  for every option.

## Working with the owner

- **Commits and pushes happen when the owner asks.** Work on a branch off
  `main`. Pushing to `main` deploys to production, so changes reach `main`
  through a pull request, merged with a merge commit (`gh pr merge --merge`,
  never a rebase) once the `check` and Cloudflare Pages checks are green.
- **The owner reviews visuals first.** After a visible change, build, take
  screenshots at a phone width (390px) and desktop (1280px or more), in light
  and dark, look at them yourself, and report what changed before committing.
- **Design choices are the owner's.** When there is more than one good
  answer, render mockups on the real site (Playwright against the built site,
  swapping in styles and markup) for both themes, and offer options with
  your recommendation first.
- **Truth over polish.** Every fact comes from the owner's material
  (PRODUCT.md, "Evidence on Hand"). Leave sections such as /shaped and /til
  for the owner to fill; write no invented project, number, quote or entry.
- **The only email on the site is `site.email`** in `content/site.ts`.

## Writing

- Copy, comments, docs and commit messages are plain and short, in British
  spelling (colour, behaviour). Use colons, commas and parentheses where
  others reach for an em dash; there are none anywhere in the repo.
- Comments are full sentences that say why, in the voice of their
  neighbours. CSS sections open with a comment describing what the reader
  sees ("Pointed at, and where you are: print, with the ink line under it.").
- Commit messages: a sentence-case summary that reads as an action ("Make
  the phone menu button three lines on a soft tile"), then bullets saying
  what changed, and why, for someone who can't see the diff.

## Code

- **Content** lives in `content/` (`site.ts`, `work/*.md`, `notes/*.md`,
  `til.ts`, `shaped.ts`, `diagrams/*.svg`); `lib/work.ts` and `lib/notes.ts`
  read and validate it, `lib/markdown.ts` renders it.
- **Pages** are `.astro` files in `src/pages/`, all inside
  `src/layouts/Base.astro` (head, header, footer). Components are in
  `src/components/`; the few things that run in the browser are plain
  TypeScript in `src/scripts/`, imported from a component's `<script>`, and
  must keep working when every page is a fresh load. The content security
  policy runs only those files and the inline scripts the build hashes, so
  write behaviour there, not in `onclick` attributes.
- **Styles** are plain CSS in one file, `src/styles/global.css`, with the
  tokens at the top. Every colour is a `light-dark()` token; `--ink` is the
  accent (clay `#a64a24` by day, coral `#f08b73` by night) and follows
  DESIGN.md's "Ink Is The Hand" rule.
- **Theme**: `<html data-theme>` holds a saved choice, set before paint by
  `BEFORE_PAINT` in `lib/before-paint.ts` (which also sets `data-js` and the
  tab icon); `src/scripts/theme.ts` changes it with a view transition.
- **Links**: internal ones are plain `<a>`; pointing at one fetches the page
  (the speculation rules in `Base.astro`). Links to other sites use
  `src/components/OutLink.astro` (or Markdown, through `lib/markdown.ts`),
  which opens a new tab, adds the ↗ and the hidden "(opens in a new tab)".
  Standalone links (small mono, an ink line drawing in underneath) share one
  selector list in `global.css`: add a new one's class there.
- **Icons** are lucide, listed in `src/components/icons.ts` and drawn by
  `src/components/Icon.astro` (or `src/scripts/icon.ts` in the browser).
- **Fonts** are the Google Fonts files in `src/fonts/`, declared in
  `src/styles/fonts.css` with size-matched fallbacks. Piazzolla and Schibsted
  Grotesk hold only weights 400 to 600 (README, "Fonts"), so set weights in
  that range. `Base.astro` preloads the Latin upright serif, sans and mono.
  The Piazzolla italic is not preloaded; use `var(--font-serif-italic)` for
  italics. Share images (`lib/og.ts`, served by the `opengraph-image`
  endpoints) read the TTFs in `assets/fonts/`.
- **Motion** always has a reduced-motion version. A page's blocks, and the
  entries of its lists, rise in on arrival ("Arrival" in `global.css`, keyed
  to `.page` and its sections and lists), so a new block joins in on its own.
  A page change is the browser's own view transition between pages
  (`@view-transition` in `global.css`), only when motion is allowed.
- `drafts/` (approved copy) and `prototypes/` (unchosen directions) are
  outside the build.

## Checking your work

- `npm run format`, `npm run lint`, `npm run check`, then `npm run build`,
  then `npm test`. The tests serve `dist/`, so build first or they test the
  old site. They run with reduced motion by default; a test about motion
  turns it back on for itself.
- Prettier (`.prettierrc.json`, 120 columns) formats the code and docs;
  `content/`, `drafts/` and `prototypes/` are left as written
  (`.prettierignore`). It keeps whitespace in `.astro` files where it falls
  (`htmlWhitespaceSensitivity: "strict"`), since a space between inline
  elements shows on the page; after formatting, the built HTML should be
  unchanged.
- `npm run check` is `astro check`, which type-checks everything, `.astro`
  files included. `npm run build` ends with the content checks in
  `scripts/check-site.mjs`.
- The build fails a page loading more than 25 kB of compressed JavaScript
  (its files and inline scripts). Pages sit at 4 to 6 kB; a new script
  should be small and plain, with no framework.
- `npm run preview` serves `dist/` (without the production headers, which
  only the tests' server applies); rebuild to see changes there.
  `npm run dev` is the live preview, at <http://localhost:4321>.
- Changing the résumé in `content/site.ts` means remaking the PDF (README,
  "The résumé").
- A visible change updates `DESIGN.md` and `.impeccable/design.json` in the
  same commit, and the tests that describe it.
