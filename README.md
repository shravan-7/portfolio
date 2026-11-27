# shravankumar

The portfolio of Shravan Kumar, product engineer: <https://csshravankumar.pages.dev>.

A static site built with Next.js and exported to `out/`, which Cloudflare Pages
serves. Everything on it comes from files in `content/`.

## Working on it

Needs the Node version in `.node-version`.

```sh
npm install
npm run dev       # live preview at http://localhost:3000
npm run build     # build to out/ and check it (see "Checks")
npm start         # serve out/ the way Cloudflare does, headers included
npm run lint
npm test          # browser tests against out/; build first
```

The first `npm test` may ask you to run `npx playwright install chromium`.

## Adding things

**A work entry.** Add `content/work/<slug>.md`. The front matter holds the
timeline entry: `title`, `year`, `when`, `place`, `role`, `short` (one line for
the home page), `summary`, and optionally `points`, `stack`, `margin` (a note
in the margin), `sketch` (`chain` or `tree`) and `order` (lower comes first).
Put text under the front matter and the entry gets its own story page, with
`headline` as its heading. `lib/work.ts` lists every field and checks them.

Most of the work is under NDA. Titles describe the work, never codenames;
leave out client names, business domains and real screenshots.

**A screenshot.** Put it in `public/projects/` and add `image` to the front
matter: `src`, `alt`, `width`, `height`, and optionally `small` (`src`,
`width`) for a narrower copy that phones download instead.

**A note.** Add `content/notes/<slug>.md` with `title`, `date` (YYYY-MM-DD) and
`summary`. Notes are listed newest first and appear in the feed.

**In stories and notes:**

- A quote that starts with `margin:` becomes a note in the margin beside the
  paragraph that follows it: `> margin: the point worth remembering.`
- `![What the drawing shows](diagram:name "Caption")` inlines
  `content/diagrams/name.svg`, so it follows the light and dark themes. Add
  `name.narrow.svg` (340 wide) for phones. The alt text is the drawing's
  description for screen readers and is required. Copy the classes an existing
  drawing uses: the `.print` group is drawn at once, the `.ink` group draws in
  as it scrolls into view.

**The résumé** is the `resume` part of `content/site.ts`, shown on the About
page. `public/resume.pdf` is printed from that page. After changing it:

```sh
npm run build; npm run resume && npm run build
```

Then commit the new PDF and `scripts/resume.fingerprint`. (The first build
stops at the résumé check, but it has already written `out/`, which is all
`npm run resume` needs.)

## Checks

`npm run build` runs `scripts/check-site.mjs` on `out/`. It fails, and so stops
a deploy, when:

- a link, image or asset points at a file that doesn't exist
- an image has no alt text
- a page doesn't have exactly one h1, a title and a description
- a page loads more than 200 kB of compressed JavaScript
- the résumé changed but `public/resume.pdf` wasn't made again

`npm test` (in `tests/smoke.spec.ts`) checks every page on a desktop and a
phone: the layout at several widths, both themes, the phone menu, the
drawings, 200% text, the page without scripts, the security headers, and an
axe accessibility scan of every page in both themes.

## Deploying

Pushing to `main` deploys. Cloudflare Pages builds the site with
`npm run build`, and the GitHub check runs lint, the build and the browser
tests.

- `public/_headers` sets the security headers and caching. It allows
  Cloudflare Web Analytics, so analytics can be switched on in the Pages
  dashboard without changing the code.
- `public/_redirects` keeps the addresses of the old site working.
- Dependabot (`.github/dependabot.yml`) opens a pull request each Monday:
  minor and patch updates grouped into one, majors one at a time, and the
  workflow actions grouped together. Merge when the check is green.

## Design

`DESIGN.md` describes the visual system (minimal: one narrow column, small type, personality in behaviour), and
`PRODUCT.md` describes who the site is for and what it must do. `drafts/` holds
the approved copy the pages were written from.

TypeScript: `typescript` is aliased to the TypeScript 6 API, which
typescript-eslint still needs, and `@typescript/native` provides TypeScript 7's
`tsc`.
