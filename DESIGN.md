---
name: Portfolio
description: A dark, ruled-row engineering portfolio with one electric lime accent.
colors:
  lime: "#c6ff3d"
  lime-ink: "#10140a"
  ground: "#0a0b0a"
  raised: "#131512"
  line: "#2b3029"
  line-strong: "#4a5246"
  text: "#ecefe8"
  muted: "#a3ab9c"
typography:
  display:
    fontFamily: "Funnel Display, system-ui, sans-serif"
    fontSize: "clamp(3rem, 9.5vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Funnel Display, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 4rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Funnel Display, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.005em"
  row-title:
    fontFamily: "Funnel Display, system-ui, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 600
    lineHeight: 1.25
  subtitle:
    fontFamily: "Funnel Display, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0em"
  lede:
    fontFamily: "Funnel Sans, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Funnel Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  prose:
    fontFamily: "Funnel Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Funnel Sans, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Funnel Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1
  code:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.8125em"
    lineHeight: 1.65
rounded:
  focus: "0.125rem"
  code: "0.25rem"
  control: "0.375rem"
  block: "0.5rem"
  dot: "50%"
spacing:
  gutter: "clamp(1.25rem, 5vw, 4rem)"
  page: "68rem"
  control-gap: "0.75rem"
  row-y: "1.5rem"
  row-gap: "2rem"
  section: "clamp(3.5rem, 9vh, 5.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.lime-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 1.25rem"
    height: "2.875rem"
  button-primary-hover:
    backgroundColor: "{colors.text}"
    textColor: "{colors.lime-ink}"
  button-primary-current:
    backgroundColor: "transparent"
    textColor: "{colors.lime}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 1.25rem"
    height: "2.875rem"
  button-ghost-hover:
    backgroundColor: "transparent"
    textColor: "{colors.lime}"
  button-small:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.lime-ink}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "2.375rem"
  nav-link:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    padding: "0.375rem 0"
  nav-link-current:
    textColor: "{colors.text}"
  row:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    typography: "{typography.row-title}"
    padding: "1.5rem 0"
  row-hover:
    textColor: "{colors.lime}"
  text-link:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  text-link-hover:
    textColor: "{colors.lime}"
  code-block:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text}"
    typography: "{typography.code}"
    rounded: "{rounded.block}"
    padding: "1.125rem 1.25rem"
---

# Design System: Portfolio

## Overview

**Creative North Star: "The Lit Stack"**

A conventional professional engineering portfolio, played straight. The page is a green-black ground with off-white type and hairline rules; a single electric lime marks what can be acted on and what was built. Nothing else is coloured. The one owned idea is the layer mark: every project states which of four stack layers (Interface, API, Data, Infra) the owner built, as a filled lime dot, against a hollow ring for a layer that was not theirs.

Density is calm and list-like. Work and writing are ruled rows in a single 68rem column, not cards; inner pages are a heading, a muted lede, and ruled lists of pairs. The system is flat: no shadows, no gradients, no imagery, and one raised surface reserved for code. Motion is colour changes and translations of a quarter rem, eased out; nothing animates on scroll or on load.

**Key Characteristics:**
- Green-black ground, off-white text, gray-green hairlines.
- One accent, electric lime, spent on actions, current location, hover and built-layer marks.
- Ruled rows with a fixed meta column instead of cards.
- Filled dot for built, hollow ring for not built, always paired with a text label.
- Funnel Display for headings at weight 600, Funnel Sans for everything read, Martian Mono only inside code.
- Flat surfaces; state is shown by colour and a short slide of the arrow.

## Colors

A near-black with a faint green cast, a ramp of gray-greens that share its hue, and one saturated lime.

### Primary
- **Electric Lime** (#c6ff3d): the fill of the primary button and the Contact button; the underline of the current nav item; the hover and focus colour of row titles, row rules, text links and ghost buttons; the fill of built-layer dots; links inside post prose; the focus outline; text selection.
- **Lime Ink** (#10140a): text on a lime fill, and on the off-white fill the primary button takes on hover.

### Neutral
- **Ground** (#0a0b0a): the page, the header bar, the browser theme colour.
- **Raised** (#131512): the background of code blocks and inline code. No other surface uses it.
- **Line** (#2b3029): every hairline rule: header and footer borders, row dividers, definition-list dividers, code borders.
- **Line Strong** (#4a5246): the ghost button border, the hollow ring of an unbuilt layer, blockquote rule, list markers on the résumé, scrollbar thumb.
- **Text** (#ecefe8): headings, body copy, row titles, built-layer labels, the availability line.
- **Muted** (#a3ab9c): ledes, row summaries, dates and years, nav links at rest, footer, definition terms, section paragraphs.

### Named Rules
**The One Colour Rule.** Lime is the only hue. It is spent on an action, the current location, a hover or focus state, or a built layer, and on nothing decorative.

**The Print Inversion Rule.** In print the same tokens are remapped to black on white (text #111, muted #444, rules #ccc) and the lime becomes ink black; header, footer and action rows are hidden.

## Typography

**Display Font:** Funnel Display (with system-ui, sans-serif)
**Body Font:** Funnel Sans (with system-ui, sans-serif)
**Label/Mono Font:** Martian Mono (with ui-monospace, monospace), code only

**Character:** One family in two cuts: the display cut is wide and firm at weight 600, the text cut is plain and quiet. Hierarchy comes from size and from the text/muted colour pair, not from weight variety, case or tracking.

### Hierarchy
- **Display** (600, clamp(3rem, 9.5vw, 6rem), 0.98): the owner's name in the home hero. One per site.
- **Headline** (600, clamp(2.5rem, 6vw, 4rem), 1.05): the h1 of every inner page. Post titles are capped at 20ch.
- **Title** (600, clamp(1.5rem, 2.6vw, 2rem), 1.05): section headings. The home page's closing call scales this up to clamp(2rem, 4.5vw, 3rem).
- **Row Title** (600, 1.3125rem, 1.25): the title of a project or post row, in the display face.
- **Subtitle** (600, 1.1875rem, 1.3): h3, used for résumé entries and prose subheads.
- **Lede** (400, 1.1875rem, 1.5): the muted paragraph under a page heading, max 40rem. The hero pitch is the same role at clamp(1.1875rem, 2vw, 1.4375rem), line-height 1.45.
- **Body** (400, 1.0625rem, 1.6): default text.
- **Prose** (400, 1.125rem, 1.7): post bodies, max 42rem.
- **Label** (400, 0.9375rem): nav links, dates, years, definition terms, footer, text links. Sentence case, no tracking; dates use tabular numerals. Layer marks in rows step down to 0.875rem.
- **Code** (Martian Mono, 0.8125em of its context, 1.65 in blocks): inline code and code blocks only.

### Named Rules
**The Mono Is Code Rule.** Martian Mono appears inside `code` and `pre` and nowhere else. Dates, years, labels and metadata are Funnel Sans.

**The Balanced Heading Rule.** Headings wrap balanced, with tight negative tracking only at headline size and above (-0.01em), easing to 0 by h3.

## Layout

A single centred column, 68rem wide, with a fluid gutter of clamp(1.25rem, 5vw, 4rem). The header and footer rules run the full width of the viewport while their content aligns to the column. Content is left-aligned throughout; reading blocks narrow inside the column (ledes 40rem, prose 42rem, page sections and definition lists 46rem).

The recurring structure is a ruled list with a fixed left column: 7.5rem for a row's year or date, 9rem for a résumé period or a definition term, the content in the remaining space. Project rows add a third, auto-width column on the right for the layer marks. Rows have 1.5rem of vertical padding; definition pairs 0.9375rem.

Vertical rhythm is fluid and tied to viewport height: sections open with clamp(3.5rem, 9vh, 5.5rem), inner pages with clamp(3rem, 9vh, 5.5rem), page parts with clamp(3rem, 7vh, 4.5rem), the hero with clamp(4rem, 14vh, 8.5rem) above and clamp(3.5rem, 10vh, 6rem) below. A section head sets its heading and a muted "all" link on one baseline, 1.25rem above the first rule. Action rows sit 2rem below their text with a 0.75rem gap.

Responsive behaviour, two breakpoints:
- **Below 52rem:** the layer marks leave the right column and drop under the row's summary, aligned to the content column.
- **Below 40rem:** every two-column grid (rows, definition pairs, résumé entries) collapses to one column; the header stops being sticky and wraps, with the name and Contact button on the first line and the four links spread across the second; nav links and the small button grow to a 2.75rem touch height.

## Elevation & Depth

Flat. There are no shadows, gradients, blurs or overlays anywhere in the build. The sticky header is opaque ground with a hairline beneath it, not a translucent layer. Separation is done with 1px rules; the only tonal step is the raised surface behind code, which also carries a hairline border.

### Named Rules
**The Hairline Rule.** Structure is a 1px line in the line colour. A surface never lifts; a rule turns lime when its row is hovered or focused, and that is the whole depth vocabulary.

## Shapes

Mostly square. Rows, lists and page regions have no corners at all, only horizontal rules. Radius appears on small objects and stays small: controls are gently eased (0.375rem), inline code slightly (0.25rem), code blocks and prose images a little more (0.5rem), the focus outline barely (0.125rem). Borders are 1px; the layer mark is the exception at 1.5px.

The one recurring figure is the circle: a 0.5rem dot in rows and a 0.625rem dot on project pages, filled lime when the layer was built and a hollow ring in the strong line colour when it was not. The arrow is a 16px stroked chevron-arrow (1.75 stroke, round caps), drawn inline in the current text colour.

## Components

### Buttons
Solid and plain; the lime button is the loudest object on any page.
- **Shape:** gently eased corners (0.375rem), 1px border, 2.875rem tall, 1.25rem side padding, label at 600 / 1rem in Funnel Sans.
- **Primary:** lime fill and border, lime-ink label. One per action group, always first.
- **Hover / Focus:** the fill and border turn to the text colour over 0.2s; active nudges down 1px. Focus is the global 2px lime outline at 3px offset.
- **Ghost:** transparent with a strong-line border and text-colour label; on hover the border and label turn lime. Sits second, beside a primary.
- **Small:** 2.375rem tall, 1rem padding, 0.9375rem label; used for Contact in the header. Grows to 2.75rem on narrow screens.
- **Current:** when a button links to the current page it empties to a lime outline with a lime label.

### Navigation
- **Header:** sticky bar on the ground colour with a hairline below; the owner's name at left in the display face (600, 1.125rem), four page links, then the small Contact button.
- **Links:** muted, 0.9375rem, no underline; text colour on hover. The current page's link is text colour with a 2px lime bottom border.
- **Mobile:** not sticky; links wrap to a full-width second line, spread evenly, 2.75rem tall.
- **Footer:** a hairline, then the owner's name and role at left and Email, GitHub, LinkedIn at right, all muted at 0.9375rem; links turn lime on hover.

### Rows (signature)
The site's unit of content, used for projects and posts. The whole row is one link.
- **Structure:** a list opened by a top hairline; each row closes with a bottom hairline. A muted meta cell (year or date) in a 7.5rem column, then a display-face title over a muted one-sentence summary (max 34rem).
- **Hover / Focus:** the row's bottom rule and its title turn lime, and an arrow beside the title fades in while sliding 0.375rem into place. Colour over 0.2s, the slide over 0.25s.
- **Empty:** a single muted sentence between two hairlines.

### Layer marks (signature)
- **In a row:** four labels in a line (Interface, API, Data, Infra) at 0.875rem, each led by a 0.5rem dot. Built: lime dot, text-colour label. Not built: hollow ring, dimmed label. Each carries a hidden "Built:" or "Not built:" prefix for assistive tech.
- **On a project page:** a ruled list, one layer per line: a 0.625rem dot, the layer name in a 7rem column, then a sentence on what was built. Built lines are text colour with the name at 600; unbuilt lines are muted at 400.

### Text links
- **More / Back:** muted 0.9375rem label with an arrow; on hover the label turns lime and the arrow slides 0.25rem in its direction of travel. Back uses the same arrow rotated.
- **Next:** a full-width link between two hairlines in the display face (600, 1.75rem) with a muted "Next:" prefix; hover turns the text and bottom rule lime.
- **Inline:** links inside prose are lime with a 1px underline; links inside definition lists are text colour, underlined, lime on hover.

### Definition lists
- **Pairs:** ruled rows with a muted term in a 9rem column and the value beside it. Used for contact details and résumé skills.
- **Meta strip:** a wrapping line of term-over-value groups between two hairlines, under a project's lede.
- **Résumé entry:** a muted period in a 9rem column, then an h3 and a muted bulleted list, opened by a top hairline.

### Code
- **Inline:** Martian Mono on the raised surface with a hairline border, 0.25rem corners.
- **Block:** the same surface and border, 0.5rem corners, 1.125rem by 1.25rem padding, horizontal scroll.
- **Blockquote:** a 1px strong-line rule on the left, muted text.

## Do's and Don'ts

### Do:
- **Do** keep lime (#c6ff3d) as the only hue, and spend it only on an action, the current location, a hover or focus state, or a built layer.
- **Do** list work and writing as ruled rows: a 7.5rem meta column, a display-face title, a muted summary, 1px rules in the line colour.
- **Do** show a layer's status with the filled dot or hollow ring and a text label together, with the hidden "Built:" / "Not built:" prefix.
- **Do** build hierarchy from size and the text/muted pair; headings are Funnel Display at 600, everything else Funnel Sans.
- **Do** keep motion to colour changes (0.2s) and translations of at most 0.375rem (0.25s) on the cubic-bezier(0.16, 1, 0.3, 1) curve, and honour reduced motion.
- **Do** collapse every two-column grid to one column below 40rem and keep touch targets at 2.75rem there.
- **Do** keep the global focus outline: 2px lime, 3px offset.

### Don't:
- **Don't** introduce a second accent colour, a gradient, or a tinted panel.
- **Don't** put projects or posts in a card grid.
- **Don't** add shadows, blur or translucent layers; depth is a hairline.
- **Don't** use Martian Mono outside `code` and `pre`.
- **Don't** use the raised surface for anything but code.
- **Don't** animate on scroll or on page load.
- **Don't** rely on the dot's colour alone to say whether a layer was built.
