# portfolio

The portfolio of Shravan Kumar, product engineer: <https://csshravankumar.pages.dev>.

A static site built with Astro into `dist/`, which Cloudflare Pages serves.
Everything on it comes from files in `content/`.

## Working on it

Needs the Node version in `.node-version`.

```sh
npm install
npm run dev       # live preview at http://localhost:4321
npm run build     # build to dist/ and check it (see "Checks")
npm run preview   # serve dist/ at http://localhost:4321
npm run check     # astro check: types, .astro files included
npm run lint      # ESLint
npm run format    # Prettier; the GitHub check fails on unformatted files
npm test          # browser tests against dist/; build first
```

The first `npm test` may ask you to run `npx playwright install chromium`.

`npm run preview` is Astro's own server, without the response headers in
`public/_headers`. The browser tests serve `dist/` with `scripts/serve.mjs`
instead, which applies them as Cloudflare does.

Astro's anonymous usage data is off: on a new machine run
`npx astro telemetry disable` once; the GitHub check and Cloudflare's build
set `ASTRO_TELEMETRY_DISABLED=1`.

## Adding things

**A work entry.** Add `content/work/<slug>.md`. The front matter holds the
timeline entry: `title`, `year`, `when`, `place`, `role`, `short` (one line for
a story without `inShort`), `summary`, and optionally `points`, `stack`,
`outcome` (what came of it, under its row on the home page), `repo` (where its
code is, if anyone can read it), `sketch` (`chain`, `tree` or `vault`) and
`order` (lower comes first).
Put text under the front matter and the entry gets its own story page, with
`headline` as its heading. `lib/work.ts` lists every field and checks them.

Most of the work is under NDA. Titles describe the work, never codenames;
leave out client names, business domains and real screenshots.

**A screenshot.** Put it in `public/projects/` and add `image` to the front
matter: `src`, `alt`, `width`, `height`, and optionally `small` (`src`,
`width`) for a narrower copy that phones download instead.

**A note.** Add `content/notes/<slug>.md` with `title`, `date` (YYYY-MM-DD) and
`summary`. Notes are listed newest first and appear in the feed, in full.

**In stories and notes:**

- A quote that starts with `margin:` becomes a note in the margin beside the
  paragraph that follows it: `> margin: the point worth remembering.`
- `![What the drawing shows](diagram:name "Caption")` inlines
  `content/diagrams/name.svg`, so it follows the light and dark themes. Add
  `name.narrow.svg` (340 wide) for phones. The alt text is the drawing's
  description for screen readers and is required. Copy the classes an existing
  drawing uses: the `.print` group is drawn at once, the `.ink` group draws in
  as it scrolls into view.
- `![…](lab:name "Caption")` is the same drawing, swapped for a version you
  can play with once the page loads. The working version is code: add it in
  `src/scripts/` and list it in `src/scripts/labs.ts`.
- Each `##` heading gets a link beside it that copies the section's address.
- `<details class="fold">` with a `<summary>` folds a long part away, such as
  the older half of a devlog. Leave a blank line after the summary, so what
  follows is still read as Markdown.

**The résumé** is the `resume` part of `content/site.ts`, shown on the About
page. `public/resume.pdf` is printed from that page. After changing it:

```sh
npm run build; npm run resume && npm run build
```

Then commit the new PDF and `scripts/resume.fingerprint`. (The first build
stops at the résumé check, but it has already written `dist/`, which is all
`npm run resume` needs.)

**Fonts** are Google Fonts' own files, in `src/fonts/`, each under the SIL Open
Font License, whose text is kept beside them (`OFL-*.txt`). Piazzolla and Schibsted
Grotesk are trimmed to the weights the site sets, 400 to 600, which makes them
about a seventh smaller. A new weight outside that range means trimming fresh
copies from Google to the new range, with
[fontTools](https://github.com/fonttools/fonttools)
(`pip install fonttools brotli`), and widening `font-weight` in
`src/styles/fonts.css` to match:

```sh
fonttools varLib.instancer piazzolla-latin.woff2 wght=400:700 -o src/fonts/piazzolla-latin.woff2
```

## Checks

Every `astro build` ends with two steps on `dist/` (integrations in
`astro.config.mjs`). First, `scripts/script-hashes.mjs` lists the hash of each
script written into a page in the content security policy, in
`dist/_headers`, so the browser runs those and refuses any other. Then
`scripts/check-site.mjs` fails the build, and so stops a deploy, when:

- a link, image or asset points at a file that doesn't exist
- an image has no alt text
- a page doesn't have exactly one h1, a title and a description
- a page loads more than 25 kB of compressed JavaScript
- the résumé changed but `public/resume.pdf` wasn't made again

`npm test` (in `tests/smoke.spec.ts`) checks every page on a desktop and a
phone: the layout at several widths, both themes, the phone menu, the
drawings, 200% text, the page without scripts, the security headers, and an
axe accessibility scan of every page in both themes.

## Deploying

Pushing to `main` deploys. Cloudflare Pages builds the site with
`npm run build` and serves `dist/` (its build output directory setting), and
the GitHub check runs lint, the build and the browser tests.

- `public/_headers` sets the security headers and caching (the build fills
  in the hashes of the pages' own scripts). It allows
  Cloudflare Web Analytics, so analytics can be switched on in the Pages
  dashboard without changing the code.
- `public/_redirects` keeps the addresses of the old site working.
- Dependabot (`.github/dependabot.yml`) opens a pull request each Monday:
  minor and patch updates grouped into one, majors one at a time, and the
  workflow actions grouped together. Merge when the check is green.

## Design

`DESIGN.md` describes the visual system (minimal: one narrow column, small type, personality in behaviour), and
`PRODUCT.md` describes who the site is for and what it must do.

TypeScript: `typescript` is aliased to TypeScript 6, which typescript-eslint
and `astro check` need.

## Licence

The code is under the MIT licence (`LICENSE`). The writing, the drawings and
the résumé are not: all rights reserved (`content/LICENSE`). The fonts are
under the SIL Open Font License, kept beside them.
