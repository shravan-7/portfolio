---
name: Shravan Kumar
description: A product engineer's working notebook in clean type, written in two hands, print for what is stated and one fountain-pen ink for what is written by hand.
colors:
  paper: "#f5f7fa"
  paper-deep: "#eaeef4"
  print: "#151b2b"
  print-soft: "#4c5566"
  rule: "#d5dae3"
  rule-strong: "#7f8899"
  ink: "#2342a8"
  ink-wash: "rgb(35 66 168 / 0.08)"
  ink-select: "rgb(35 66 168 / 0.18)"
  night-paper: "#0f131b"
  night-paper-deep: "#171c27"
  night-print: "#e6e9ef"
  night-print-soft: "#a2abba"
  night-rule: "#262d3a"
  night-rule-strong: "#5d6779"
  night-ink: "#92abff"
  night-ink-wash: "rgb(146 171 255 / 0.12)"
  night-ink-select: "rgb(146 171 255 / 0.3)"
typography:
  display:
    fontFamily: "Piazzolla, Georgia, serif"
    fontSize: "clamp(2.375rem, 1rem + 3.2vw, 3.75rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Piazzolla, Georgia, serif"
    fontSize: "clamp(2.25rem, 1.4rem + 2.8vw, 3.75rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Piazzolla, Georgia, serif"
    fontSize: "clamp(1.625rem, 1.2rem + 1.2vw, 2.125rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  subhead:
    fontFamily: "Piazzolla, Georgia, serif"
    fontSize: "clamp(1.375rem, 1.15rem + 0.7vw, 1.75rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.005em"
  entry-title:
    fontFamily: "Piazzolla, Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.005em"
  subtitle:
    fontFamily: "Piazzolla, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.25
  lede:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.55
  lead:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
  margin-note:
    fontFamily: "Piazzolla, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.4
  code:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "tnum"
rounded:
  hair: "0.125rem"
  code: "0.1875rem"
  sm: "0.25rem"
  md: "0.375rem"
spacing:
  pad: "clamp(1.25rem, 5vw, 3.5rem)"
  sheet: "74rem"
  date: "7.5rem"
  t1: "2.5rem"
  t2: "3.5rem"
  margin: "14.5rem"
  measure: "38rem"
  part: "clamp(4rem, 9vw, 6.5rem)"
components:
  link:
    textColor: "{colors.ink}"
  write-big:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  button:
    backgroundColor: "transparent"
    textColor: "{colors.print-soft}"
    typography: "{typography.small}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 0.875rem"
    height: "2.25rem"
  button-hover:
    textColor: "{colors.ink}"
  copy-code:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.print-soft}"
    rounded: "{rounded.sm}"
    padding: "0 0.75rem"
    height: "1.875rem"
  code-block:
    backgroundColor: "{colors.paper-deep}"
    textColor: "{colors.print}"
    rounded: "{rounded.sm}"
    padding: "2.75rem 1.25rem 1rem"
  nav-link:
    textColor: "{colors.print}"
    typography: "{typography.body}"
  theme-switch-option:
    textColor: "{colors.print-soft}"
    rounded: "{rounded.sm}"
    size: "2rem"
  theme-switch-option-active:
    backgroundColor: "{colors.ink-wash}"
    textColor: "{colors.ink}"
  margin-note:
    textColor: "{colors.ink}"
    typography: "{typography.margin-note}"
    width: "{spacing.margin}"
  entry-date:
    textColor: "{colors.print-soft}"
    typography: "{typography.label}"
    width: "{spacing.date}"
---

# Design System: Shravan Kumar

## Overview

**Creative North Star: "The Annotated Notebook"**

Every page is a sheet from a product engineer's working notebook, set in clean modern type rather than faked handwriting. Two hands share the sheet. Print, blue-black on cool paper, carries what is stated: headings, entries, reading text. Ink, one deep fountain-pen blue, carries what is written by hand: margin notes, links, the one action, and the strokes of every drawing. The reader's eye learns the split within a screen: blue means the owner leaning in.

The page is a grid. Dates and headings hang to the left of the text, and the text runs in one main column at a reading measure. On stories and notes, the long reading, a single hairline separates a margin column where notes sit beside the thing they comment on; the index pages (home, Work, Notes, About) have no margin and use the width instead. Ruled entry lines cross the whole sheet, margin included, like printed notebook rules. Depth is absent; this is paper. Drawings are line diagrams in the same two hands, and the ink layer arrives last: it draws in once as each drawing scrolls into view. Everything else is still.

Night is the same notebook, not a terminal costume: blue-black paper, paper-white print, a lighter ink. The world rejects cream paper, the hero-plus-cards portfolio, and dark terminal styling.

**Key Characteristics:**
- Two hands: print for what is stated, ink for what is written by hand.
- A notebook grid from 64rem: date, gutter, main text, gutter, margin, with a hairline at the margin. Index pages (`.sheet.plain`) set the margin and second gutter to zero and drop the hairline.
- Hanging headings and dates; body text in one main column at 38rem.
- Margin notes in Piazzolla italic ink; inline with a 1px ink rule on narrow screens.
- Flat paper: hairline rules only, no shadows.
- Line drawings whose ink strokes draw in once on scroll; static with reduced motion or no scripts.

## Colors

Cool paper, blue-black print in two strengths, two greys of ruling, and one blue ink. Every color is declared once through `light-dark()` so day and night are the same tokens.

### Primary
- **Fountain-Pen Ink** (ink; night-ink at night): everything written by hand. Margin notes, figure captions, links, the "Write to me" action, the active theme option, focus outlines, syntax keywords and constants, and the ink strokes and handwritten notes of drawings.
- **Ink Wash** (ink-wash): the faintest tint of ink, for the selected theme option and filled regions inside drawings.
- **Ink Selection** (ink-select): text selection.

### Neutral
- **Cool Paper** (paper; night-paper): the page. Cool off-white by day, blue-black by night; also the fill that lets drawing shapes sit over strokes.
- **Deep Paper** (paper-deep): code blocks and inline code, the only tonal step in the system.
- **Blue-Black Print** (print): headings, reading text, entry titles, print strokes in drawings.
- **Soft Print** (print-soft): dates, stacks, meta lines, facts, the footer, secondary labels in drawings.
- **Rule** (rule): the margin hairline, entry rules, header and footer rules, image and code borders.
- **Strong Rule** (rule-strong): list strokes, the button border, link underlines on entry titles, blockquote rules, thin and "off" marks in drawings, scrollbars.

### Named Rules
**The Two Hands Rule.** Ink is for what the owner writes by hand: notes, links, actions and drawing strokes. Never set stated content (headings, body, entry titles) in ink, and never introduce a second accent; syntax highlighting stays inside ink and shades of print.

**The Cool Paper Rule.** Paper is cool (#f5f7fa), never cream or warm.

## Typography

**Display Font:** Piazzolla (with Georgia, serif), variable optical size, roman and italic
**Body Font:** Schibsted Grotesk (with system-ui, sans-serif)
**Label/Mono Font:** Fragment Mono 400 (with ui-monospace, monospace)

**Character:** A characterful optical-size serif for headings and for the hand in the margin, a clean grotesque for reading, and a quiet mono for the notebook's machine marks.

### Hierarchy
- **Display** (Piazzolla 500, clamp(2.375rem, 1rem + 3.2vw, 3.75rem), 1.05, -0.02em): the home headline only, one line per half, shrinking on narrow phones so each half fits.
- **Headline** (Piazzolla 500, clamp(2.25rem, 1.4rem + 2.8vw, 3.75rem), 1.05): inner page titles.
- **Title** (Piazzolla 500, clamp(1.625rem, 1.2rem + 1.2vw, 2.125rem), 1.15): section headings.
- **Subhead** (Piazzolla 500, clamp(1.375rem, 1.15rem + 0.7vw, 1.75rem), `--fs-subhead`): prose h2, home story titles, Work entry titles, the next-story link and the big address link. One fluid step for all of them.
- **Entry Title** (Piazzolla 500, 1.375rem, 1.25): the header name, the phone menu's links and the résumé name.
- **Subtitle** (Piazzolla 500, 1.25rem, `--fs-subtitle`): prose h3, "Other work" and the résumé's job titles.
- **Lede / Lead / Body** (Schibsted Grotesk 400, 1.1875rem / 1.125rem / 1.0625rem, 1.55 / 1.55 / 1.6): page ledes; the home intro, one-line row titles and ink lines (`--fs-lead`, the latter two in Piazzolla); reading text, held to a 38rem measure. Strong is 600.
- **Margin Note** (Piazzolla italic 400, 1.0625rem, 1.4, ink): margin notes and figure captions.
- **Code** (Fragment Mono 400, 0.875rem, `--fs-code`): code blocks.
- **Label** (Fragment Mono 400, 0.8125rem, tabular numerals): dates, stacks, read time, note facts.
- **Diagram labels** are set in px on purpose (15px text, 14px soft labels, 17px ink notes, 12.5px hashes): they are drawn into fixed boxes, and in rem they would grow with the reader's text size and spill out.

### Named Rules
**The Machine Marks Rule.** Mono is for what a machine would write: dates, hashes, permission bits, stacks, read time and code. Never for headings, labels of UI or decoration.

**The Hand Is Italic Rule.** Anything in the owner's handwriting voice (margin notes, captions, notes inside drawings) is Piazzolla italic in ink. Italic serif is not used for stated content.

## Layout

One sheet width everywhere: header, page and footer all sit at min(100% - 2 × pad, 74rem). Below 64rem the sheet is one column; margin notes sit inline after their text with a 1px ink rule on the left, and facts drop below a rule.

From 64rem the sheet becomes the notebook grid: date (7.5rem), gutter (2.5rem), main (fluid), gutter (3.5rem), margin (14.5rem). A 1px rule-colored hairline runs the full height of the sheet, centred in the second gutter. Sections, entries and page heads subgrid onto these columns: dates and back links sit in the date column, headings hang from the date column across to the main column, body sits in the main column, and notes and facts sit in the margin. Screenshots and diagrams stop short of the hairline.

In long-form prose, paragraphs are indented to the main column while h2 and h3 hang left; margin notes written as `> margin:` float right into the margin beside the paragraph that follows them; diagrams start at the main column and run into the margin. A diagram with a narrow version swaps to it below 40rem; otherwise it keeps a 34rem minimum and scrolls sideways.

Rhythm: parts are separated by clamp(4rem, 9vw, 6.5rem); entries pad 1.5rem above and 1.625rem below between full-width rules; prose blocks step 1.125rem, headings open 3.25rem.

### Named Rules
**The Hanging Rule.** Headings and dates hang left of the text; body never starts at the date column on a wide screen.

**The One Hairline Rule.** One vertical hairline marks the margin. Ruled entry lines run across the whole sheet, margin included.

**The Hang Needs A Reason Rule.** Text hangs to the right of the date column only where that column carries dates (entries, the in-short labels, story prose under its headings). A section with no dates, like the home opening and "Have something to build?", sits on one left edge with its heading. The home headline tops out at 3.75rem so it stays in proportion with the 1.125rem intro beneath it.

**The Margin Is For Reading Rule.** The margin exists only on stories and notes, where a note sits beside the paragraph it comments on. Index pages have none: a note worth keeping there becomes an ink line in the text (`.ink-line`) or under its entry (`.feature-note`), and a note that only describes the page is deleted.

## Elevation & Depth

None. The system is flat paper: no shadows, no lifted surfaces. Structure comes from 1px rules, one tonal step (deep paper for code), and the grid. Motion is the only other dimension: pages fade in over 0.3s, page changes keep the header fixed while the page fades out over 0.15s, a theme change crossfades the whole page over 0.45s, and drawing ink wipes in left to right (clip-path, 1.2s, ease cubic-bezier(0.16, 1, 0.3, 1), 0.15s delay) once the drawing is in view. With reduced motion, movement goes and only fades remain; without scripts, the ink is simply there.

### Named Rules
**The Flat Paper Rule.** Nothing casts a shadow. If something needs separating, rule it.

**The Ink Arrives Last Rule.** Only the ink layer of a drawing animates, once, on scroll into view. Print strokes, text and layout never animate in.

## Shapes

Square paper with barely softened edges: 0.25rem on buttons, code blocks and screenshots, 0.1875rem on inline code, 0.125rem on focus outlines, 0.375rem on the theme switch tray. Every border is 1px. List marks are short ruled strokes (0.625rem × 1px in strong rule), never bullets. Drawings use 1.25px round-capped print strokes and 1.5px ink strokes, 2-unit corner radii on boxes, and 4/4 dashes for the provisional.

## Components

### Links and the One Action
- **Links:** ink with a 1px underline at 45% ink, offset 0.2em; the underline goes full ink on hover.
- **Write to me:** the one action, in ink, weight 500, with an inline SVG arrow that nudges 0.1875rem on hover. The big form (the email in Offer) is set in the serif title scale.
- **Focus:** a 2px ink outline, offset 3px, on every focusable element.

### Buttons
- **Shape:** quiet outlined (1px strong rule, 0.25rem radius, min height 2.25rem).
- **Default:** transparent with soft print text, Schibsted 0.9375rem; may carry a 16px inline SVG icon.
- **Hover:** border and text turn ink over 0.2s. A changing label keeps the width of its longest state.
- **Copy (code):** a smaller variant on paper with a rule border, sitting in its own strip above the first line of a code block.

### Navigation
- Name at left in Piazzolla 500 (1.3125rem), Work, Notes and About at right in print with hidden underlines; hover and current page show an ink underline, 2px for the current page. "Write to me" sits last, in ink. The header rule is 1px; the header wraps on narrow screens and stays put through page transitions.

### Theme Switch
- Light, dark and system, as three 2rem icon options in a 1px rule tray (0.375rem radius). The active option has an ink border, ink-wash fill and ink icon. Shown only with scripts and `light-dark()` support; restated in system colors under forced colors.

### Timeline Entry
- A ruled row: mono date in the date column, serif title and text in the main column (titles in print with a strong-rule underline that turns ink on hover). Bulleted points use ruled strokes; the stack closes in mono soft print. On phones the Work page hides the date column (the meta line carries the dates) and clamps the stack to two lines.
- Home features (`.feature`): the three stories, each with its year hanging in the date column, title, one line, a read link, and on the right its ink sketch (or screenshot) with its note beneath in ink italic. On phones the year sits on the title's line and the sketch is hidden, leaving the note with a 1px ink rule.
- Brief rows (`.brief`): mono date and a serif title link, one line each, for the rest of the work and the latest note.
- Story margin (`.head-margin`): the facts (Where, When, Role, Length) and below a rule an "On this page" list of the story's sections, in print, turning ink on hover. It sits at the top of the margin, not stuck to the screen, so it never covers the margin notes further down. Phones show the facts as one line and leave the list out.
- Closing (`.closing`): at the end of every story and note, a heading, one line and the address in ink with its copy button, so the reader never has to scroll back up to get in touch. Notes then link back to all notes.
- Arrival: an entry reached by a link (`/work#slug`) gets a soft ink wash that fades after a couple of seconds, from `:target` or, after a move within the site, `data-arrived`.
- Hit areas: small text links (read links, back links, footer links, "Next") carry an invisible layer about 44px tall, so they are easy to tap without changing the layout. One-line rows (`.brief-row`) are a single link the height of the row.
- Story summary (`.in-short`): three rows, "What it is", "What I did", "What came of it", with labels in the date column; the story's facts (Where, When, Role) sit in the margin, and become one soft line under the heading on phones.

### Margin Note
- Piazzolla italic ink, 1.0625rem/1.4. In the margin column on wide screens; inline with a 1px ink left rule and 1rem indent on narrow ones. May carry a small ink sketch above it (max 11rem, 9rem narrow).

### Diagram
- An inline SVG with a print group and an ink group. Print strokes and labels in print and soft print (Schibsted 15px, mono 12.5–13px for values, mono 17px for bits); ink strokes, ink notes (Piazzolla italic 17px) and ink wash fills in ink. Shapes fill with paper so strokes read as drawn on the page. The caption below is ink italic serif. Restated in system colors under forced colors.

### Code Block
- Deep paper with a 1px rule border and 0.25rem radius, Fragment Mono 0.875rem; keywords and constants in ink, everything else in print and soft print.

### Résumé Print
- Printing shows only the résumé: A4, 12mm × 15mm margins, black on white, 9.5pt body, a 6.5rem date column, no header, footer or margin.

## Do's and Don'ts

### Do:
- **Do** put everything written by hand (notes, captions, links, actions, drawing strokes) in ink, and everything stated in print.
- **Do** hang headings and dates left of the 38rem main column, and on stories and notes put asides in the 14.5rem margin beside what they comment on.
- **Don't** give an index page a margin column, or say a thing twice on one page: each piece of content has one home (stories on their pages, the full list on Work, the offer on About).
- **Do** draw diagrams as line drawings in the two hands, with a narrow version for screens under 40rem when the shape doesn't fit.
- **Do** separate with 1px rules; let entry rules cross the margin.
- **Do** keep motion to fades and the one ink draw-in, and keep everything static with reduced motion or without scripts.
- **Do** restate every color-carried state in system colors under forced colors.

### Don't:
- **Don't** add a second accent color, or use ink for headings or body text.
- **Don't** use cream or warm paper, or turn night into a terminal theme.
- **Don't** use Fragment Mono for anything a machine wouldn't write.
- **Don't** add shadows, cards or lifted surfaces.
- **Don't** use bullet glyphs; list marks are short ruled strokes.
- **Don't** animate print, text or layout into view.
