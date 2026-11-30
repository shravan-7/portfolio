# AGENTS.md

Shravan Kumar's portfolio: a static Next.js 16 site (React 19.3, TypeScript)
exported to `out/` and served by Cloudflare Pages at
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
- `node_modules/next/dist/docs/`: before using any Next.js API. Next 16
  differs from older versions; read the guide rather than recalling.

## Working with the owner

- **Commits and pushes happen when the owner asks.** Work on a branch off
  `main`. Pushing to `main` deploys to production, so changes reach `main`
  through a pull request, merged with `gh pr merge --rebase` once the `check`
  and Cloudflare Pages checks are green.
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
- **Styles** are plain CSS in one file, `app/globals.css`, with the tokens at
  the top. Every colour is a `light-dark()` token; `--ink` is the accent
  (clay `#a64a24` by day, coral `#f08b73` by night) and follows DESIGN.md's
  "Ink Is The Hand" rule.
- **Theme**: `<html data-theme>` holds a saved choice, set before paint by
  `BEFORE_PAINT` in `app/layout.tsx` (which also sets `data-js` and the tab
  icon); `components/ThemeSwitch.tsx` changes it with a view transition.
- **Links**: internal ones use `next/link`. Links to other sites use
  `components/OutLink.tsx` (or Markdown, through `lib/markdown.ts`), which
  opens a new tab, adds the ↗ and the hidden "(opens in a new tab)".
  Standalone links (small mono, an ink line drawing in underneath) share one
  selector list in `globals.css`: add a new one's class there.
- **Icons** are lucide, re-exported from `components/icons.tsx` and drawn
  with its `ICON` props.
- **Fonts** load through `next/font` in `app/layout.tsx`. The Piazzolla
  italic is a separate face that is not preloaded; use
  `var(--font-serif-italic)` for italics. Share images (`lib/og.tsx`) read
  the TTFs in `assets/fonts/`.
- **Motion** always has a reduced-motion version. A page's blocks, and the
  entries of its lists, rise in on arrival ("Arrival" in `globals.css`, keyed
  to `.page` and its sections and lists), so a new block joins in on its own. A page change is a view
  transition, started by React's `<ViewTransition>` in `app/template.tsx`.
- `drafts/` (approved copy) and `prototypes/` (unchosen directions) are
  outside the build.

## Checking your work

- `npm run lint`, then `npm run build`, then `npm test`. The tests serve
  `out/`, so build first or they test the old site. They run with reduced
  motion by default; a test about motion turns it back on for itself.
- The build fails a page loading more than 200 kB of compressed JavaScript.
  `/work/agent-governance` sits near 183 kB, so check the build's report
  after adding client code.
- `npm start` serves `out/` with the production headers; rebuild to see
  changes there. `npm run dev` is the live preview.
- Changing the résumé in `content/site.ts` means remaking the PDF (README,
  "The résumé").
- A visible change updates `DESIGN.md` and `.impeccable/design.json` in the
  same commit, and the tests that describe it.
