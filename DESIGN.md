---
name: Shravan Kumar
description: A minimal, text-first portfolio in one narrow column, near-black on ivory, whose character lives in small, careful behaviour rather than decoration.
colors:
  paper: "#faf9f5"
  paper-deep: "#efede5"
  print: "#141413"
  print-soft: "#5f5d57"
  rule: "#e3e0d6"
  rule-strong: "#b1ada1"
  ink: "#a64a24"
  ink-line: "rgb(166 74 36 / 0.45)"
  ink-wash: "rgb(166 74 36 / 0.09)"
  ink-select: "rgb(166 74 36 / 0.18)"
  night-paper: "#0e0e0e"
  night-paper-deep: "#181818"
  night-print: "#ededed"
  night-print-soft: "#8f8f8f"
  night-rule: "#222222"
  night-rule-strong: "#4a4a4a"
  night-ink: "#f08b73"
typography:
  headline:
    fontFamily: "Piazzolla, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0em"
  home-headline:
    fontFamily: "Piazzolla, Georgia, serif"
    fontSize: "1.625rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0em"
  subhead:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.3
  item-title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  long-read:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  list:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.65
  small:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  meta:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    fontFeature: "tnum"
  note:
    fontFamily: "Piazzolla, Georgia, serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
  tag:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
  code:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
  link-mono:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    letterSpacing: "0.05em"
  wordmark:
    fontFamily: "Piazzolla, Georgia, serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    letterSpacing: "-0.005em"
rounded:
  xs: "0.125rem"
  sm: "0.25rem"
  md: "0.375rem"
  lg: "0.5rem"
  xl: "0.75rem"
  pill: "999px"
spacing:
  pad: "clamp(1.25rem, 5vw, 3.5rem)"
  measure: "38rem"
  wide: "52rem"
  section: "3.5rem"
  gutter: "3.5rem"
components:
  link:
    textColor: "{colors.print}"
    typography: "{typography.body}"
  row:
    textColor: "{colors.print}"
    typography: "{typography.list}"
    rounded: "{rounded.md}"
    padding: "0.4375rem 0.625rem"
  row-hover:
    backgroundColor: "{colors.paper-deep}"
  tag:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.0625rem 0.375rem"
  in-short:
    backgroundColor: "{colors.paper-deep}"
    rounded: "{rounded.lg}"
    padding: "1.25rem 1.375rem"
  code-block:
    backgroundColor: "{colors.paper-deep}"
    textColor: "{colors.print}"
    typography: "{typography.code}"
    rounded: "{rounded.lg}"
    padding: "1rem 1.25rem"
  theme-switch:
    textColor: "{colors.print-soft}"
    rounded: "{rounded.pill}"
    size: "2rem"
  section-title:
    textColor: "{colors.print-soft}"
    typography: "{typography.list}"
---

# Design System: Shravan Kumar

## Overview

**Creative North Star: "Quiet Until You Touch It"**

The site is one narrow column of small, clear type, near-black on ivory, with nothing that isn't needed. It sits in the tradition of the best personal sites engineers keep (text first, lists instead of cards, generous air), and its character is in how it behaves, not in how it is dressed. Point at the last words of the headline, or tap them, and they come apart. Press "Take this page apart" and the whole home page does the same, with a note on each part. Point at a row in a list and the rest of the list steps back. The owner chose this direction from a field of prototypes, with Lee Robinson's and Rauno Freiberg's sites as the bar for restraint and craft, and asked for it to carry a personal touch of its own.

Print is near-black on a soft ivory paper by day and near-white on near-black by night, in two strengths. Day is tuned for long reading: the ivory is a step down from white so it doesn't glare, and print sits at about 17.5:1 on it. One colour besides print, a terracotta clay by day and a coral by night, is the owner's hand: it draws the drawings, writes the margin notes, and shows every way onward (link underlines, the one action, where you are, focus). Reading text and headings stay in print, so the ink reads as a pen in the margin of a printed page, a few percent of any screen. Links in a sentence are print with an ink underline, and turn to ink when pointed at; links that stand on their own are small mono with an ink line that draws in under them.

**Key Characteristics:**

- One 38rem column for the header, every page and the footer; drawings may widen to 52rem.
- Small type: 1rem reading text (1.0625rem in stories and notes), 0.9375rem lists, quiet grey section headings.
- Lists of one-line rows (title, hairline, date) instead of cards.
- A serif (Piazzolla) only for the name in the header, page titles and margin notes; everything else in Schibsted Grotesk.
- Behaviour as the signature: the headline comes apart, the whole home page can be taken apart, and the rest of a list steps back while one row is pointed at.
- On a wide screen, a story's sections sit in the left gutter and its margin notes in the right, beside the text.

## Colors

Two strengths of print, two greys of rule, one tonal step of paper, and one colour of the hand: clay by day, coral by night. Every colour is declared through `light-dark()`, so day and night are the same tokens.

### Primary

- **Hand Ink** (ink, clay; night-ink, coral): what the owner drew, marked or wrote in the margin, and what leads somewhere. Inside drawings and sketches: the strokes, notes and fills. Outside them: margin notes, the About pull line, the notes on the home page's parts, the "story" tag, "Write to me" and the address, the name's handle when pointed at, the current page's underline, the current section in a story's list, a row's hairline and date when pointed at, link text when pointed at, and focus rings. Clay (#a64a24) sits at 5.5:1 on the paper and 4.9:1 on deep paper; coral (#f08b73, the coral of catala.dev) at 8:1 and 7.3:1 on the night papers, so everything in either reads as text.
- **Hand Line** (ink-line): clay at 45% by day, coral at 55% by night. For link underlines, the tag's outline and the narrow margin note's rule.
- **Selection** (ink-select): a wash of the ink (clay at 18%, coral at 30%) behind selected text, which stays print.

### Neutral

- **Paper** (paper): the page.
- **Deep Paper** (paper-deep): hovered rows, the story summary, code.
- **Print** (print): headings, reading text, link text at rest.
- **Soft Print** (print-soft): section headings, dates, meta lines, back links. Ledes are whole paragraphs, so they read in print.
- **Rule** (rule): row hairlines, dividers, borders of buttons.
- **Strong Rule** (rule-strong): list strokes, hairline pills on controls, the scrollbar.

### Named Rules

**The Ink Is The Hand Rule.** The ink marks what the owner drew, marked or wrote in the margin, and the ways onward. It never colours reading text or a heading, never fills an area larger than a wash, and never carries meaning alone: every inked state also has an underline, a stroke, a fill or a position.

**The Grey Means Quieter Rule.** Soft print is for things that support the text (dates, labels, headings of sections), never a paragraph to be read, and never for something the reader must act on.

## Typography

**Display Font:** Piazzolla (with Georgia, serif), for the name in the header, page titles and margin notes
**Body Font:** Schibsted Grotesk (with system-ui, sans-serif)
**Mono Font:** Fragment Mono, for code and for the links that stand on their own

### Hierarchy

- **Headline** (Piazzolla 500, 1.75rem, 1.2): inner page titles. The home headline is 1.625rem. Piazzolla is narrow, so titles keep its own letter spacing (never tightened) and open the word gaps by 0.04em.
- **Subhead** (Schibsted 600, 1.1875rem): prose h2.
- **Item title** (Schibsted 600, 1.0625rem): Work entries and note titles.
- **Body** (Schibsted 400, 1rem, 1.65): reading text, at the 38rem measure. Stories and notes are long reads and set it at 1.0625rem, 1.7.
- **Smoothing:** greyscale smoothing (`-webkit-font-smoothing: antialiased`) in the dark theme only; it thins strokes, which suits light type on dark and starves dark type on light.
- **List** (0.9375rem): rows, section headings (in soft print, weight 400), the header.
- **Small and meta** (0.875rem and 0.8125rem): facts lines, dates. Standalone links are mono at 0.8125rem.
- **Note** (Piazzolla italic, 0.9375rem): margin notes, in ink. The About page's one quoted line uses the same face at 1.0625rem, in ink.
- **Tag** (0.75rem): the "story" tag and the code Copy button.
- **Quotes:** curly, in everything a reader sees (don’t, “Explain”); straight only in code. A number and its unit stay on one line (4 KB).
- **Diagram labels** are in px on purpose: they are drawn into fixed boxes.

### Named Rules

**The Small Type Rule.** Hierarchy comes from weight and grey, not size. Nothing on an index page is larger than the page title.

## Layout

Everything shares one column, min(100% − 2 × pad, 38rem), centred. Sections are 3.5rem apart, each led by a soft-print heading. Rows are flex lines (title, a 1px hairline that fills the gap, date) with 0.625rem hit padding that hangs outside the column.

On stories and notes, drawings break out to min(52rem, the viewport less its padding). From 80rem the empty gutters work: the story's "On this page" list sits sticky in the left gutter, and margin notes sit in the right gutter beside the paragraph they comment on; drawings then widen only 2rem past the column on each side, so they stay clear of both. The section being read is marked in the list in ink, the rest stay soft. The rail's label sits level with the back link. Narrower, a story with five sections or more folds the same list under its summary ("On this page", drawn like the résumé's fold, in print because it is something to press); shorter ones leave it out. Folds open and close at their own height over 0.25s, in step with the chevron, on screen only; with reduced motion they open at once. The rail's current section changes colour over 0.2s. Margin notes then sit inline with a 2px rule.

### Named Rules

**The One Column Rule.** No page is wider than the column except drawings, and the home page while it is taken apart. Nothing sits side by side in the column.

## Elevation & Depth

Flat, with one exception, which really does float over the page: the phone menu card, with a soft shadow (0 12px 32px at 10% black), behind which the page steps back to 35%. Everything else is separated by space, hairlines or the one tonal step.

## Shapes

Gentle: 0.125rem on focus outlines, 0.375rem on rows and the code Copy button, 0.5rem on the story summary, code blocks and images, 0.625rem on the phone menu button's tile, 0.75rem on the phone menu card, and pill on the boxed controls: tags and the theme switch. Borders are 1px. List marks are short ruled strokes.

## Components

- **Row:** a link the width of the column plus its hit padding: title, hairline, date, with a long title wrapping inside its own column and the hairline and date on its last line. Hover fills deep paper and draws the hairline over in ink from the title to the date (0.35s), with the date turning to ink as the line reaches it; the rest of the list fades to 45%. With reduced motion the line is simply there. A touch screen gets none of this, so a tap leaves nothing marked. Under each entry on the home page, one line in soft meta type says what came of it; a story row also carries a pill "story" tag in ink with an ink-line outline. Up to 30rem wide the hairline is left out, since a wrapped title leaves only a stub of it.
- **Theme change:** the page is captured as one picture (a view transition) and the new theme spreads over it in a circle from the switch, 0.65s on an ease-in-out curve (cubic-bezier(0.65, 0, 0.35, 1)), until it reaches the furthest corner. The switch's icon turns with it: the leaving one rotates a quarter away and shrinks, the arriving one rotates in. With reduced motion the new theme fades in over 0.45s instead and the icon just swaps. Nothing else on the page animates during the change.
- **Arrival:** on every page, the first one included, its parts rise 1.2rem into place as they fade in (0.7s, on catala.dev's gentler ease-out, cubic-bezier(0.22, 1, 0.36, 1)), one after another 50ms apart: the page's blocks in order, and inside a section or a list (home rows, notes, Work entries, /til and /shaped) each heading and entry in turn, counting on from where its section sits, eight steps at most in all, so the last part starts by 350ms. The header and footer stay put. A page change is the browser's own view transition between pages: the page being left fades out in 0.14s while the new one fades in over 0.24s, its parts rising as above. Only the start is held, so nothing stays transformed once it has arrived. With reduced motion everything is simply there, and the new page replaces the old without a crossfade. A page printed straight after it arrives is printed whole, with no part caught mid-rise. Taken from catala.dev's page entrance.
- **Role line:** what the owner is and where they work from, in print at weight 500, straight after the home headline, which doesn't say.
- **Address:** the address as an ink link with its arrow, wherever it is offered, then a Copy button (src/scripts/copy-address.ts) for someone whose email opens in a browser tab: a copy icon and the word in soft print, in the mono of the standalone links, ink when pointed at. Pressed, the word is "Copied" for 1.6s. Hidden without scripts. "Write to me" on the home page starts an email directly.
- **Fold in a story:** a part of a story folded away under a print summary with a chevron, as the résumé is; Vaultly's older devlog.
- **Comes apart:** the last two words of the home headline and its full stop, one span per letter, each with a fixed drift that also spreads them rightward so no letter runs into the next; the heading carries its sentence as its accessible name; on hover they separate over 0.6s and settle back; on a touch screen a tap separates them and they settle back after 1.5s. Off with reduced motion. On arrival the letters start apart, twice as far, and settle into the words (0.9s, after 0.45s). The home page's link preview shows them apart too (`lib/drift.ts` holds the drifts for both).
- **Taken apart (home page):** "Take this page apart", under the status, in the mono of the standalone links, ink with a dashed ink line under it. Pressed, the page becomes an exploded drawing of itself (0.7s, the arrival's ease-out): a dashed ink line runs down its left side, each part gets a dashed outline and slides rightward off the line, each further than the last (up to 9rem on a wide screen; up to 48rem wide there is no room, so each part steps in by up to 1.5rem instead), the headline's letters stay apart, and five numbered notes in the margin's hand open between the parts and say what each one is. The last note is the address, "the only one that needs you", and gives the page's files, size and first paint, measured in the reader's own browser. "Put it back together" is the same button, and another after the last note, which leads back to the top; Escape does it too. A row can still be pressed while it is out of place. With reduced motion the parts are simply there, moved. Hidden without scripts (src/scripts/take-apart.ts, src/components/PartNote.astro).
- **Drawing you can play with:** written `![…](lab:name)` in Markdown, a figure that ships its still drawing (so it reads without scripts) and swaps in a working version once loaded (src/scripts/labs.ts, which loads each lab's code only on its page). There are two. The hash chain (src/scripts/hash-chain-lab.ts, on the agent governance story) uses the real mechanics: SHA-256 links from 64 zeros and a P-256 ECDSA checkpoint signed by a key made in the browser. Boxes in print, what changed in ink (a wash for the edited event, kept after recompute; dashed for recomputed ones), hashes in mono, the instruction in print, actions as pill buttons (focus moves to the next useful control when the pressed one turns off), the verdicts in a deep-paper box (announced once typing pauses, so a screen reader isn't talked over), and, under the chain, a soft line saying the cryptography is real. When a recompute or Start over changes hashes, each changed box sends out an ink ring (35% ink, 0 to 0.5rem, 600ms), one box after another down the chain at 90ms steps, and the seal's new verdict fades in once the cascade has passed; typing changes no hash and sets off nothing. With reduced motion the changed boxes flash a tint together, in place. Prints as the still drawing. The room a lab takes is kept from the start (`--lab-height`, measured per width), so the text below doesn't move when it arrives. Its text box is outlined in soft print, so it shows where to type, and on touch screens is 1rem, so an iPhone doesn't zoom, and in the sans, so the whole line fits. The refresh tokens (src/scripts/token-rotation-lab.ts, on the Vaultly story) follow the API's rules: a live token is swapped for a new one and marked used, and a used one coming back ends every session the person has; the API's ten seconds of grace for two tabs are left out, and the note says so; a switch brings back the old lookup that skipped used tokens, so a replay is only refused and the copy keeps its session. The same row of boxes, oldest first and the newest five shown, each with its number, a random id in mono and its state: live in print, used in soft print, ended in ink and dashed. Above each, in soft print, who holds it (browser, copy) and whether they've been signed out. Three actions as pill buttons (Refresh in this browser, Copy the cookie, Refresh with the copy), then the switch, a checkbox in ink, with Start over at the end of its line; the status box says what the server did and who is still signed in. A new token sends out the same ink ring.
- **How I know:** under a note's facts, one line on how the problem was found and the fix checked, with the label in print. Only facts the repositories show.
- **Side pages and Notes end on the way to write:** /notes, /til and /shaped close as a note does ("A question, or something I got wrong?"), /uses as Work does ("Have something to build?").
- **Notes list (/notes):** under the lede, a standalone link to the notes feed (RSS), which carries each note in full: plain HTML, with each drawing given as its description and a link to see it on the site. Each entry: title, date and read time in soft print, and the summary in print. The whole entry is the link; hover fills deep paper, turns the title to ink, and the rest step back to 45%, as rows do. A hairline in rule sits between entries, halfway between them and inside the column, as between entries on Work.
- **Side pages (/til, /uses, /shaped):** each opens with a back link to the page it belongs to (Notes, About, About), and the header marks that page as current.
- **Today I learned (/til):** dated one- or two-sentence lessons, newest first, separated by hairlines, each with an optional small link to where it happened, named for its story. Linked from the Notes lede.
- **Uses (/uses):** the machine and tools, grouped under quiet section titles in plain lists. Read off the machine, so only what is really in use. Linked from the Now section on About.
- **What shaped how I build (/shaped):** the same hairline list as Today I learned; each entry has its kind and whose in soft print, its name as an item title, a line on why, and an optional link. Linked from How I work on About once it has three entries; until then nothing links to it and it asks not to be indexed.
- **Off the clock sketch:** one strip in the drawing hand on About, a thing for each item in the list's order (a wave, a knight, cards, a bat and ball, a road). Hidden from screen readers, like every sketch, because the list says it.
- **Work entry:** title and year on one line, a meta line, a story's drawing (on every screen, so phones see it too), the summary, its first three points with ruled strokes (the rest are in the résumé), the stack in meta type, a read link for stories, and a link to the code where anyone can read it (it follows the summary on the story's own page). An entry reached from a link gets a deep-paper wash that fades.
- **Story head:** a back link, the title, a facts line (place · when · role · read time) that breaks only between whole facts, each line ending on its separator, and the in-short summary on deep paper.
- **Closing:** a rule, a bold small heading, one line, and the address, at the end of every story, every note and the Work page. After it, a story links to the next story (the last links back to Work), and a note to the next note and to all notes.
- **Section link:** with a pointer that can hover, and room in the margin, a small lucide link icon in soft print just left of each section heading in a story or note, coming up (0.15s) when the heading is pointed at and turning to ink under the pointer. Pressed, it goes to the section, copies the section's full address, and shows an ink tick for 1.6s (src/scripts/section-links.ts). Hidden from assistive tech and the tab order, where the heading and the contents list serve; phones go without.
- **Not found:** the heading, one line saying the address may have a typo or have moved, the home page, Work and Notes as a short list, and "Or write to me".
- **Header and menu:** the name at left as a wordmark (Piazzolla semibold, 1.1875rem, at its display optical size of 30 so the letters sit close, with word gaps opened 0.06em), then Work, Notes and About as standalone links (see below: ink at rest, print with the line when pointed at or current), and nothing else: the ways to write and the résumé live on the pages. On phones a menu button: three ink lines (1.5px, round ends) on a soft 2.375rem tile of deep paper with a 0.625rem radius and no outline, heard as "Menu". Open, or pointed at with a mouse, a rule-strong hairline rings the tile; open, the outer lines meet and turn into an × and the middle one fades (0.25s, the site's ease-out). It opens a card under it (0.2s, from 96% scale; it leaves in 0.15s on an ease-in curve, with the page coming back on the same curve): 15rem wide, 0.75rem radius, the pages as padded rows in mono, ink at rest and print on deep paper when pointed at or current, with no line. The button is a thumb's size though the tile is smaller.
- **Name in the header:** pointed at or pressed, "Shravan Kumar" lifts 0.2em and fades out (0.16s) while the GitHub handle, @shravan-7, rises 0.25em into the same cell in ink (0.2s, the site's ease-out); let go, they swap back. Reached from the keyboard it stays the name, since the link leads home. The two share one grid cell, so nothing beside them moves. The handle is hidden from assistive tech, which hears the name. With reduced motion they only crossfade. Taken from catala.dev's name, in this site's colours.
- **Links that stand on their own** (the pages in the header, the footer, back and next links, and the links that read on: "Read the full story", "All notes", the notes feed, the proofs on About, the links on /til and /shaped, the résumé PDF): Fragment Mono at 0.8125rem, letter-spaced 0.05em, no underline. Pointed at or focused, they turn to ink and a 1px ink line draws in under them from the left (0.22s, the site's ease-out), then leaves to the right; their arrows are in ink. The header's pages and the footer's links are the other way round, and alike: ink at rest, print with the line when pointed at, and the current page, or the one a side page or story belongs to, keeps its line. Taken from catala.dev's links, in this site's colours. With reduced motion only the colour changes.
- **Links in a sentence:** print with an ink-line underline, all ink when pointed at. A link to another site (src/components/OutLink.astro, and Markdown's links to http addresses) opens in a new tab, tells assistive tech so, carries no underline at rest, and ends in a small ↗ in ink that nudges further out when pointed at; links within the site always open in place.
- **Footer:** a rule, then GitHub, LinkedIn and X as standalone links to other sites, with the theme switch at the right. No name or year. The notes feed is linked from the Notes page instead.
- **Theme switch:** one round icon button, light or dark; its hairline pill shows only on hover and keyboard focus. It starts on the system's theme; a press overrides it and is remembered, and a press back to the system's own theme clears the override. Its icon is where a press goes (a moon on a light page, a sun on a dark one), picked by CSS; to assistive tech it's a "Dark theme" toggle that is pressed or not.
- **Tab icon:** the monogram "SK" in the name's serif (Piazzolla at weight 650 and its display optical size of 30, set 0.6/17em tight, the letters' ink centred) in a tile with a 7/32 radius, drawn as the theme's print with its paper cut out: a near-black tile with ivory letters in light, a near-white tile with near-black letters in dark, so it stands out on a tab bar of the same theme. Both are drawn in `lib/tab-icon.ts` and written into the page as data URLs, never served as files: the script that runs before the first paint adds the page's one icon tag for the theme on screen, and the theme switch changes it at the moment the theme does (at the press, not after the reveal, and on a change of the system theme), so the tab never waits on, or repeats, a download. There is deliberately no other icon tag for it to compete with. The .ico (used only without scripts; 16, 32 and 48px) and the home-screen icon (`public/apple-icon.png`, 180px, edge to edge since iOS rounds it) keep the light version. The letters are outlines taken from the font, so the icon never waits on a font either.
- **Code block:** deep paper, 0.5rem radius, quiet syntax in print and soft print, a Copy button that appears on hover; on a touch screen it is always there, above the code at the right, so it never covers a line. No ligatures in code, so it shows what a reader would type. Lines are kept within the column on a wide screen (about 63 characters); on a phone wide code scrolls, with a soft shade on whichever edge has more behind it.
- **Margin note:** serif italic in ink, the owner's aside; beside its paragraph in the right gutter on a wide screen, under it with a 2px ink-line rule on a narrow one. A link in it keeps the ink and is marked by its underline.
- **Diagram:** inline SVG in print and the hand's colour; its coloured strokes draw in once as it scrolls into view. Printed, they are all there.

## Do's and Don'ts

### Do:

- **Do** keep every page in the one 38rem column, with only drawings breaking out.
- **Do** put personality into behaviour (hover, pointer, time), and keep each behaviour small and optional.
- **Do** list things as one-line rows before reaching for anything larger.
- **Do** keep everything readable and complete without scripts and with reduced motion.

### Don't:

- **Don't** add cards, hero images, gradients or a second colour.
- **Don't** put ink on reading text, headings or large areas; it is the hand in the margin, not the page.
- **Don't** make type larger to make it important; use weight and grey.
- **Don't** animate text or layout into view beyond the one arrival (the headline's last words settling is part of it): no reveals on scroll, no second entrance.
