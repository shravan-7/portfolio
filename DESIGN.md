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
  ink-wash: "rgb(166 74 36 / 0.09)"
  ink-select: "rgb(20 20 19 / 0.12)"
  night-paper: "#0e0e0e"
  night-paper-deep: "#181818"
  night-print: "#ededed"
  night-print-soft: "#8f8f8f"
  night-rule: "#222222"
  night-rule-strong: "#4a4a4a"
  night-ink: "#93a8ff"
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
    textColor: "{colors.print-soft}"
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

The site is one narrow column of small, clear type, near-black on ivory, with nothing that isn't needed. It sits in the tradition of the best personal sites engineers keep (text first, lists instead of cards, generous air), and its character is in how it behaves, not in how it is dressed. Point at the last words of the headline, or tap them, and they come apart. Move along the work list and a story's drawing follows the pointer. The owner chose this direction from a field of prototypes, with Lee Robinson's and Rauno Freiberg's sites as the bar for restraint and craft, and asked for it to carry a personal touch of its own.

Colour is almost absent. Print is near-black on a soft ivory paper by day and near-white on near-black by night, in two strengths. Day is tuned for long reading: the ivory is a step down from white so it doesn't glare, and print sits at about 17.5:1 on it. One drawing colour exists, and only inside drawings, where it marks the part the drawing is about: a terracotta clay by day, a quiet blue by night. Links are print with a grey underline that darkens on hover.

**Key Characteristics:**
- One 38rem column for the header, every page and the footer; drawings may widen to 52rem.
- Small type: 1rem reading text (1.0625rem in stories and notes), 0.9375rem lists, quiet grey section headings.
- Lists of one-line rows (title, hairline, date) instead of cards.
- A serif (Piazzolla) only for page titles and margin notes; everything else in Schibsted Grotesk.
- Behaviour as the signature: the headline comes apart, drawings follow the pointer, the rest of a list steps back while one row is pointed at.
- On a wide screen, a story's sections sit in the left gutter and its margin notes in the right, beside the text.

## Colors

Two strengths of print, two greys of rule, one tonal step of paper, and one drawing colour (clay by day, blue by night) that lives only in drawings. Every colour is declared through `light-dark()`, so day and night are the same tokens.

### Primary
- **Drawing Clay** (ink; night-ink, a blue): the strokes, notes and fills of the hand inside drawings and sketches, and nothing else. Clay sits at 5.5:1 on the paper and 4.9:1 on deep paper, so its labels read as text.

### Neutral
- **Paper** (paper): the page.
- **Deep Paper** (paper-deep): hovered rows, the story summary, code.
- **Print** (print): headings, reading text, links.
- **Soft Print** (print-soft): section headings, dates, meta lines, margin notes, the footer. Ledes are whole paragraphs, so they read in print.
- **Rule** (rule): row hairlines, dividers, borders of buttons and tags.
- **Strong Rule** (rule-strong): link underlines, list strokes.

### Named Rules
**The Ink Stays In The Drawing Rule.** The drawing colour is for drawings only. Links, actions, headings and states stay in print.

**The Grey Means Quieter Rule.** Soft print is for things that support the text (dates, labels, headings of sections), never a paragraph to be read, and never for something the reader must act on.

## Typography

**Display Font:** Piazzolla (with Georgia, serif), for page titles and margin notes
**Body Font:** Schibsted Grotesk (with system-ui, sans-serif)
**Mono Font:** Fragment Mono, for code only

### Hierarchy
- **Headline** (Piazzolla 500, 1.75rem, 1.2): inner page titles. The home headline is 1.625rem. Piazzolla is narrow, so titles keep its own letter spacing (never tightened) and open the word gaps by 0.04em.
- **Subhead** (Schibsted 600, 1.1875rem): prose h2.
- **Item title** (Schibsted 600, 1.0625rem): Work entries and note titles.
- **Body** (Schibsted 400, 1rem, 1.65): reading text, at the 38rem measure. Stories and notes are long reads and set it at 1.0625rem, 1.7.
- **Smoothing:** greyscale smoothing (`-webkit-font-smoothing: antialiased`) in the dark theme only; it thins strokes, which suits light type on dark and starves dark type on light.
- **List** (0.9375rem): rows, section headings (in soft print, weight 400), the header.
- **Small and meta** (0.875rem and 0.8125rem): back links, facts lines, dates, the footer.
- **Note** (Piazzolla italic, 0.9375rem): margin notes, in soft print. The About page's one quoted line uses the same face at 1.0625rem, in print.
- **Tag** (0.75rem): the "story" tag and the code Copy button.
- **Diagram labels** are in px on purpose: they are drawn into fixed boxes.

### Named Rules
**The Small Type Rule.** Hierarchy comes from weight and grey, not size. Nothing on an index page is larger than the page title.

## Layout

Everything shares one column, min(100% − 2 × pad, 38rem), centred. Sections are 3.5rem apart, each led by a soft-print heading. Rows are flex lines (title, a 1px hairline that fills the gap, date) with 0.625rem hit padding that hangs outside the column.

On stories and notes, drawings break out to min(52rem, the viewport less its padding). From 80rem the empty gutters work: the story's "On this page" list sits sticky in the left gutter, and margin notes sit in the right gutter beside the paragraph they comment on; drawings then widen only 2rem past the column on each side, so they stay clear of both. The section being read is marked in the list in print, the rest stay soft. The rail's label sits level with the back link. Narrower, a story with five sections or more folds the same list under its summary ("On this page", drawn like the résumé's fold, in print because it is something to press); shorter ones leave it out. Folds open and close at their own height over 0.25s, in step with the chevron, on screen only; with reduced motion they open at once. The rail's current section changes colour over 0.2s. Margin notes then sit inline with a 2px rule.

### Named Rules
**The One Column Rule.** No page is wider than the column except drawings. Nothing sits side by side in the column.

## Elevation & Depth

Flat, with two exceptions, both things that really do float over the page: the drawing that follows the pointer, a small card with a soft shadow (0 8px 24px at 8% black), and the phone menu card (0 12px 32px at 10% black), behind which the page steps back to 35%. Everything else is separated by space, hairlines or the one tonal step.

## Shapes

Gentle: 0.125rem on focus outlines, 0.375rem on rows and the code Copy button, 0.5rem on the story summary, code blocks and images, 0.75rem on the phone menu card, and pill on the boxed controls: tags, the theme switch and the Menu button. Borders are 1px. List marks are short ruled strokes.

## Components

- **Row:** a link the width of the column plus its hit padding: title, hairline, date, with a long title wrapping inside its own column and the hairline and date on its last line. Hover fills deep paper; the rest of the list fades to 45%. A story row carries a pill "story" tag and, under it, one line in soft meta type saying what came of the story.
- **Peek:** a story row's sketch in a small floating card that follows the pointer, just above and to its right, placed against the whole list, only where there is a fine pointer that can hover. Off with reduced motion.
- **Theme change:** the page is captured as one picture (a view transition) and the new theme spreads over it in a circle from the switch, 0.65s on an ease-in-out curve (cubic-bezier(0.65, 0, 0.35, 1)), until it reaches the furthest corner. The switch's icon turns with it: the leaving one rotates a quarter away and shrinks, the arriving one rotates in. With reduced motion the new theme fades in over 0.45s instead and the icon just swaps. Nothing else on the page animates during the change.
- **Comes apart:** the last two words of the home headline and its full stop, one span per letter, each with a fixed drift that also spreads them rightward so no letter runs into the next; the heading carries its sentence as its accessible name; on hover they separate over 0.6s and settle back; on a touch screen a tap separates them and they settle back after 1.5s. Off with reduced motion.
- **Drawing you can play with:** written `![…](lab:name)` in Markdown, a figure that ships its still drawing (so it reads without scripts) and swaps in a working version once loaded (components/Labs, components/HashChainLab). The hash chain uses the real mechanics: SHA-256 links from 64 zeros and a P-256 ECDSA checkpoint signed by a key made in the browser. Boxes in print, what changed in ink (a wash for the edited event, kept after recompute; dashed for recomputed ones), hashes in mono, the instruction in print, actions as pill buttons (focus moves to the next useful control when the pressed one turns off), the verdicts in a deep-paper box that is a status region, and, under the chain, a soft line saying the cryptography is real. When a recompute or Start over changes hashes, each changed box sends out an ink ring (35% ink, 0 to 0.5rem, 600ms), one box after another down the chain at 90ms steps, and the seal's new verdict fades in once the cascade has passed; typing changes no hash and sets off nothing. With reduced motion the changed boxes flash a tint together, in place. Prints as the still drawing.
- **How I know:** under a note's facts, one line on how the problem was found and the fix checked, with the label in print. Only facts the repositories show.
- **Notes list (/notes):** title, date and read time in soft print, and the summary in print. The whole entry is the link; hover fills deep paper and the rest step back to 45%, as rows do.
- **Side pages (/til, /uses, /shaped):** each opens with a back link to the page it belongs to (Notes, About, About), and the header marks that page as current.
- **Today I learned (/til):** dated one- or two-sentence lessons, newest first, separated by hairlines, each with an optional small link to where it happened, named for its story. Linked from the Notes lede.
- **Uses (/uses):** the machine and tools, grouped under quiet section titles in plain lists. Read off the machine, so only what is really in use. Linked from the Now section on About.
- **What shaped how I build (/shaped):** the same hairline list as Today I learned; each entry has its kind and whose in soft print, its name as an item title, a line on why, and an optional link. Linked from How I work on About.
- **Off the clock sketch:** one strip in the drawing hand on About, a thing for each item in the list's order (a wave, a knight, cards, a bat and ball, a road). Hidden from screen readers, like every sketch, because the list says it.
- **Work entry:** title and year on one line, a meta line, a story's drawing (on every screen, so phones see it too), the summary, its first three points with ruled strokes (the rest are in the résumé), the stack in meta type, and a read link for stories. An entry reached from a link gets a deep-paper wash that fades.
- **Story head:** a back link, the title, a facts line (place · when · role · read time) that breaks only between whole facts, each line ending on its separator, and the in-short summary on deep paper.
- **Closing:** a rule, a bold small heading, one line, and the address, at the end of every story, every note and the Work page. After it, a story links to the next story (the last links back to Work), and a note to the next note and to all notes.
- **Not found:** the heading, one line saying the address may have a typo or have moved, the home page, Work and Notes as a short list, and "Or write to me".
- **Header and menu:** the name at left, Work, Notes and About in soft print (current page in print), "Write to me" underlined. On phones a small pill button with a rule-strong hairline reading Menu (Close while open, the two words sharing one width) opens a card under it (0.2s, from 96% scale; it leaves in 0.15s on an ease-in curve, with the page coming back on the same curve): 15rem wide, 0.75rem radius, the pages as padded rows with the current one on deep paper, then a rule, "Write to me" and the address. The button is a thumb's height though the pill is smaller.
- **Theme switch:** one round icon button, light or dark; its hairline pill shows only on hover and keyboard focus. It starts on the system's theme; a press overrides it and is remembered, and a press back to the system's own theme clears the override. Its icon is where a press goes (a moon on a light page, a sun on a dark one), picked by CSS; to assistive tech it's a "Dark theme" toggle that is pressed or not.
- **Tab icon:** a serif "S" in a rounded tile, drawn as the theme's print with its paper cut out: a near-black tile with an ivory S in light, a near-white tile with a near-black S in dark, so it stands out on a tab bar of the same theme. Both are drawn in `lib/tab-icon.ts` and written into the page as data URLs, never served as files: the script that runs before the first paint adds the page's one icon tag for the theme on screen, and the theme switch changes it at the moment the theme does (at the press, not after the reveal, and on a change of the system theme), so the tab never waits on, or repeats, a download. There is deliberately no other icon tag for it to compete with. The .ico (used only without scripts) and the home-screen icon keep the light version.
- **Code block:** deep paper, 0.5rem radius, quiet syntax in print and soft print, a Copy button that appears on hover. No ligatures in code, so it shows what a reader would type. Lines are kept within the column on a wide screen (about 63 characters); on a phone wide code scrolls, with a soft shade on whichever edge has more behind it.
- **Diagram:** inline SVG in print and the one drawing colour; its coloured strokes draw in once as it scrolls into view.

## Do's and Don'ts

### Do:
- **Do** keep every page in the one 38rem column, with only drawings breaking out.
- **Do** put personality into behaviour (hover, pointer, time), and keep each behaviour small and optional.
- **Do** list things as one-line rows before reaching for anything larger.
- **Do** keep everything readable and complete without scripts and with reduced motion.

### Don't:
- **Don't** add cards, hero images, gradients or a second colour.
- **Don't** use the drawing colour outside drawings.
- **Don't** make type larger to make it important; use weight and grey.
- **Don't** animate text or layout into view on load.
