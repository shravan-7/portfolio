---
name: Portfolio
description: A ruled-row engineering portfolio in a lime-on-black dark theme and a soft white and teal light theme, with layer dots that light in stack order.
colors:
  lime: "#c6ff3d"
  lime-ink: "#10140a"
  ground: "#0a0b0a"
  raised: "#131512"
  line: "#2b3029"
  line-strong: "#4a5246"
  text: "#ecefe8"
  muted: "#a3ab9c"
  code-string: "#d9ee9c"
  code-parameter: "#c8cfc0"
  code-comment: "#8b9385"
  light-ground: "#f8f6f2"
  light-raised: "#f0ede7"
  light-line: "#e2dfd8"
  light-line-strong: "#807e77"
  light-text: "#1a2422"
  light-muted: "#525a56"
  light-accent: "#0b665b"
  light-code-string: "#0b5771"
  light-code-parameter: "#374240"
  light-code-comment: "#5c625d"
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
  headline-narrow:
    fontFamily: "Funnel Display, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  closing-title:
    fontFamily: "Funnel Display, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.5vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Funnel Display, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.005em"
  next:
    fontFamily: "Funnel Display, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.2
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
  wordmark:
    fontFamily: "Funnel Display, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.2
  hero-pitch:
    fontFamily: "Funnel Sans, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 2vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.45
  lede:
    fontFamily: "Funnel Sans, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.5
  prose:
    fontFamily: "Funnel Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.7
  body:
    fontFamily: "Funnel Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Funnel Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1
  label:
    fontFamily: "Funnel Sans, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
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
  measure: "46rem"
  control-gap: "0.75rem"
  row-y: "1.5rem"
  row-gap: "2rem"
  pair-y: "0.9375rem"
  section: "clamp(3.5rem, 9vh, 5.5rem)"
  part: "clamp(3rem, 7vh, 4.5rem)"
  rail-gap: "clamp(2.5rem, 6vw, 5rem)"
  tap: "2.75rem"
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
  icon-link:
    textColor: "{colors.text}"
    typography: "{typography.label}"
    height: "1.75rem"
  icon-link-hover:
    textColor: "{colors.lime}"
  next-link:
    textColor: "{colors.text}"
    typography: "{typography.next}"
    padding: "1.5rem 0"
  next-link-hover:
    textColor: "{colors.lime}"
  layered-pair:
    textColor: "{colors.text}"
    typography: "{typography.label}"
    padding: "0.9375rem 0"
  code-block:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text}"
    typography: "{typography.code}"
    rounded: "{rounded.block}"
    padding: "3rem 1.25rem 1.125rem"
  code-inline:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text}"
    typography: "{typography.code}"
    rounded: "{rounded.code}"
    padding: "0.15em 0.4em"
  copy-button:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.code}"
    padding: "0 0.75rem"
    height: "2rem"
  copy-button-hover:
    textColor: "{colors.lime}"
  figure-image:
    backgroundColor: "{colors.raised}"
    rounded: "{rounded.block}"
---

# Design System: Portfolio

## Overview

**Creative North Star: "The Lit Stack"**

A conventional professional engineering portfolio, played straight. The page is a green-black ground with off-white type and hairline rules; a single electric lime marks what can be acted on and what was built. Nothing else is coloured. The one owned idea is the layer mark: every project states which of four stack layers (Interface, API, Data, Infra) the owner built, as a filled lime dot, against a hollow ring for a layer that was not theirs. The same lit dot leads the tool lists on the home, about and résumé pages, and the link preview cards.

Density is calm and list-like. Work and writing are ruled rows in a single 68rem column, not cards. Reading pages (a project, about, the résumé) put a 46rem main column beside a quiet rail of facts and icon links. The system is flat: no shadows, no gradients, one raised surface reserved for code and for the bed behind an image. Icons are 16px line drawings in the muted colour, always beside a text label.

Motion is small and tells the same story as the marks. Pages fade in, the home hero settles line by line, and the layer dots light one after another in stack order, once on arrival for the first list and once as each later list scrolls into view. The current-page underline in the header slides between sections. Following a project or post (from a row, the Next link or Back) morphs that one title into its new place over 0.45s with a brief blur, while the header holds still and the old page fades out in 0.15s; browsers without view transitions simply change page. Everything else is a colour change or a quarter-rem slide of an arrow. With reduced motion the fades stay and all movement and scaling go, including the title morph.

**Key Characteristics:**
- Green-black ground with off-white text, or a softly warm white ground with deep ink text, warm gray hairlines and a teal accent; the theme follows the system by default.
- One accent, electric lime, spent on actions, current location, hover and focus, built-layer dots, prose links and code keywords.
- Ruled rows with a fixed meta column instead of cards; a side rail of facts beside long reading.
- Filled dot for built, hollow ring for not built, always paired with a text label; the dots light in stack order.
- Funnel Display for headings at weight 600, Funnel Sans for everything read, Martian Mono only inside code.
- 16px line icons at 1.75 stroke, muted, never without a label.
- Flat surfaces; state is shown by colour and a short slide of the arrow.

## Colors

A near-black with a faint green cast, a ramp of gray-greens that share its hue, and one saturated lime.

### Primary
- **Electric Lime** (`lime`): the fill of the primary button and the header's Contact button; the underline of the current nav item; the hover and focus colour of row titles, row rules, text links, icon links, the Next link, the Copy button and ghost buttons; the fill of built-layer dots; links inside prose; keywords in code; the focus outline; text selection; the skip link; the dot beside the name on link preview cards.
- **Lime Ink** (`lime-ink`): text on a lime fill, and on the off-white fill the primary button takes on hover.

### Neutral
- **Ground** (`ground`): the page, the header bar, the browser theme colour, the link preview card.
- **Raised** (`raised`): the background of code blocks, inline code and the Copy button, the bed behind a project screenshot or prose figure while it loads, and the frame of the placeholder screenshots. No panel, row or section uses it.
- **Line** (`line`): every hairline rule: header and footer borders, row and pair dividers, the rail's top rule on narrow screens, code and image borders.
- **Line Strong** (`line-strong`): the ghost button border, the hollow ring of an unbuilt layer, the blockquote rule, résumé list markers, the scrollbar thumb.
- **Text** (`text`): headings, body copy, row titles, built-layer labels, values in the rail and in pairs, the availability line.
- **Muted** (`muted`): ledes, row summaries, dates and years, nav links at rest, footer, definition terms, icons at rest, captions, punctuation in code.

### Code tints
Syntax colours stay inside the palette. Keywords and links are lime; functions and constants are the text colour; punctuation is muted. Three extra tints exist only inside highlighted code:
- **Pale Lime** (`code-string`): strings and string expressions.
- **Soft Text** (`code-parameter`): parameters.
- **Dim Sage** (`code-comment`): comments.

### Light theme
The site follows the visitor's system setting by default. A three-way switch in the footer offers Light, Dark and System; a Light or Dark choice is stored, and System clears it. Dark remains the fallback for browsers without `light-dark()`. Link preview cards stay dark.

The light theme is flat and uses no lime, gradients or colour bands. Ground is a softly warm white `#f8f6f2`, Raised `#f0ede7`, Line `#e2dfd8`, Line Strong `#807e77`, Text a deep ink `#1a2422`, Muted `#525a56`. One deep teal, `#0b665b`, is both the primary button fill (with white text) and the accent: links, hover, focus, current location, built-layer dots and code keywords. Primary buttons turn to the ink colour on hover. Code tints are `#0b5771` (strings), `#374240` (parameters) and `#5c625d` (comments). Placeholder screenshots and the favicon follow the theme as far as the browser allows. Changing theme crossfades through a view transition where supported. In the CSS the fill roles are `--fill`, `--fill-edge`, `--fill-ink` and `--fill-hover`; `--accent` is the accent role.

### Named Rules
**The One Colour Rule.** Each theme has one hue: lime in dark, teal in light. In the dark theme lime is the only hue. It is spent on an action, the current location, a hover or focus state, a built layer, a prose link or a code keyword, and on nothing decorative. Code highlighting adds tints of the text colour and of lime, never a second hue.

**The Print Inversion Rule.** In print the same tokens are remapped to black on white (text #111, muted #444, rules #ccc, strong rules #999) and the lime becomes ink black; the header, footer, skip link, Copy buttons and the résumé's download button are hidden.

## Typography

**Display Font:** Funnel Display (with system-ui, sans-serif)
**Body Font:** Funnel Sans (with system-ui, sans-serif)
**Label/Mono Font:** Martian Mono (with ui-monospace, monospace), code only

**Character:** One family in two cuts: the display cut is wide and firm at weight 600, the text cut is plain and quiet. Hierarchy comes from size and from the text/muted colour pair, not from weight variety, case or tracking.

### Hierarchy
- **Display** (600, clamp(3rem, 9.5vw, 6rem), 0.98): the owner's name in the home hero. One per site.
- **Headline** (600, clamp(2.5rem, 6vw, 4rem), 1.05): the h1 of every inner page. Post titles are capped at 20ch. At viewports of 22.5rem and below it steps down to a fixed 2rem (`headline-narrow`) so a long word in a title stays on one line; the home hero keeps its own size.
- **Closing Title** (600, clamp(2rem, 4.5vw, 3rem), 1.05): the heading of the home page's closing call. One per site.
- **Title** (600, clamp(1.5rem, 2.6vw, 2rem), 1.05, -0.005em): section headings, in pages and in prose.
- **Next** (600, 1.75rem, 1.2): the Next link's title; its "Next:" prefix is the same size at 400 in muted.
- **Row Title** (600, 1.3125rem, 1.25): the title of a project or post row, in the display face.
- **Subtitle** (600, 1.1875rem, 1.3, no tracking): h3, used for résumé entries and prose subheads.
- **Wordmark** (600, 1.125rem, 1.2): the owner's name in the header, display face.
- **Hero Pitch** (400, clamp(1.1875rem, 2vw, 1.3125rem), 1.45): the muted role-and-pitch paragraph under the name, max 40rem.
- **Lede** (400, 1.1875rem, 1.5): the muted paragraph under a page heading, max 40rem.
- **Prose** (400, 1.125rem, 1.7): Markdown bodies of posts and projects and the about text, max 42rem, with running text capped at 38rem. Blocks are spaced 1.25em apart; headings get 2.25em above and 0.75em below.
- **Body** (400, 1.0625rem, 1.6): default text, including row summaries, pair values, and values in the rail.
- **Button** (600, 1rem, 1): button labels.
- **Label** (400, 0.9375rem): nav links, dates, years, definition terms, layer marks in rows, the rail, icon links, footer, captions, text links, the small button and the Copy button. Sentence case, no tracking; dates use tabular numerals.
- **Code** (Martian Mono, 0.8125em of its context, 1.65 in blocks): inline code and code blocks only.

The complete set of sizes in the build is: 0.9375rem, 1rem, 1.0625rem, 1.125rem, 1.1875rem, 1.3125rem, 1.75rem, 2rem, the four clamps above, and 0.8125em for code. Nothing is set smaller than 0.9375rem outside code.

### Named Rules
**The Mono Is Code Rule.** Martian Mono appears inside `code` and `pre` and nowhere else. Dates, years, labels and metadata are Funnel Sans.

**The Balanced Heading Rule.** Headings wrap balanced and may break inside a long word; paragraphs, list items and definitions wrap pretty. Negative tracking is used only at headline size and above (-0.01em), easing to -0.005em at title size and 0 at h3.

## Layout

A single centred column, 68rem wide, with a fluid gutter of clamp(1.25rem, 5vw, 4rem). The header and footer rules run the full width of the viewport while their content aligns to the column. Content is left-aligned throughout; reading blocks narrow inside the column (ledes and the hero pitch 40rem, prose 42rem, page parts, pairs, the Next link and the rail when stacked 46rem, row summaries 34rem).

The recurring structure is a ruled list with a fixed left column: 7.5rem for a row's year or date, 9rem for a definition term, 11rem for a résumé period (on the résumé the skills pairs take 11rem too, so both lists share a column). Project rows add a third, auto-width column on the right for the layer marks. Rows have 1.5rem of vertical padding, résumé entries 1.25rem, layer lines 1rem, pairs 0.9375rem.

**Main column and side rail.** Project, about and résumé pages split into a main column (up to 46rem) and a rail filling the rest, separated by clamp(2.5rem, 6vw, 5rem). The rail is sticky 6.5rem from the top, set in the label size and muted colour, with its values and links in the text colour; it holds a short definition list (Year, Role, Stack), a location line with an icon, icon links, and on the résumé the Download PDF button. It starts level with the first part of the main column.

Vertical rhythm is fluid and tied to viewport height: home sections open with clamp(3.5rem, 9vh, 5.5rem), inner pages with clamp(3rem, 9vh, 5.5rem), page parts and the rail with clamp(3rem, 7vh, 4.5rem), the hero with clamp(4rem, 14vh, 8.5rem) above and clamp(3.5rem, 10vh, 6rem) below, the Next link with clamp(3.5rem, 8vh, 5rem), the footer with clamp(4rem, 10vh, 7rem). A section head sets its heading and a muted "all" link on one baseline, 1.25rem above the first rule. Action rows sit 2rem below their text with a 0.75rem gap. A list directly under a page lede sits 3rem below it.

Responsive behaviour, four breakpoints:
- **60rem and below:** the rail drops under the main column, stops being sticky, takes a top hairline and a 46rem cap. On project pages (facts first) it moves above the write-up instead, directly under the lede, with no rule.
- **52rem and below:** the layer marks leave a project row's right column and drop under its summary, aligned to the content column.
- **40rem and below:** the header becomes one line with a menu button (see Navigation); every two-column grid (rows, pairs, résumé entries) collapses to one column and layer lines put their sentence under the name; marks wrap. Without scripts the header stops being sticky and wraps: name and Contact button on the first line, page links spread across the second.
- **22.5rem and below:** inner-page h1 is a fixed 2rem.

**The Tap Height Rule.** At 40rem and below every text control is at least 2.75rem tall: nav links, the header name, the small button, More and Back links, icon links and the Copy button. Stacked icon links tighten their gap to 0.125rem so the taller targets do not spread the list. Full buttons are already 2.875rem at every size.

## Elevation & Depth

Flat. There are no shadows, gradients, blurs or overlays anywhere in the build. The sticky header is opaque ground with a hairline beneath it, not a translucent layer. Separation is done with 1px rules; the only tonal step is the raised surface behind code and images, which also carries a hairline border.

### Named Rules
**The Hairline Rule.** Structure is a 1px line in the line colour. A surface never lifts; a rule turns lime when its row or Next link is hovered or focused, and that is the whole depth vocabulary.

## Shapes

Mostly square. Rows, lists and page regions have no corners at all, only horizontal rules. Radius appears on small objects and stays small: buttons and the skip link are gently eased (0.375rem), inline code and the Copy button slightly (0.25rem), code blocks and images a little more (0.5rem), the focus outline barely (0.125rem). Borders are 1px; the hollow layer ring is the exception at 1.5px.

The one recurring figure is the circle: a 0.5rem dot in rows and layered pairs and a 0.625rem dot on project pages, filled lime when the layer was built and a hollow ring in the strong line colour when it was not.

**Icons.** One set, Lucide, drawn at 16px with a 1.75 stroke, round caps and joins, no fill, hidden from assistive tech: arrow right, arrow up-right, clock, download, file, mail, map pin, RSS. Lucide ships no brand marks, so GitHub and LinkedIn are two hand-drawn outlines on the same 24-unit grid at the same size and stroke. An icon always sits to the left of a text label (0.5rem to 0.625rem gap) and never stands alone; it is muted at rest and turns lime with its link, and inside a button it takes the button's label colour. The arrow is the same set's arrow right, rotated 180 degrees for Back.

The favicon is a rounded ground square with a lime stepped line descending from a lime dot.

## Components

### Buttons
Solid and plain; the lime button is the loudest object on any page.
- **Shape:** gently eased corners (0.375rem), 1px border, 2.875rem tall, 1.25rem side padding, label at 600 / 1rem in Funnel Sans. May lead with one icon at a 0.625rem gap (mail on the email button, download on the résumé PDF).
- **Primary:** lime fill and border, lime-ink label. One per action group, always first.
- **Hover / Focus:** the fill and border turn to the text colour over 0.2s; active nudges down 1px. Focus is the global 2px lime outline at 3px offset.
- **Ghost:** transparent with a strong-line border and text-colour label; on hover the border and label turn lime. Sits second, beside a primary.
- **Small:** 2.375rem tall, 1rem padding, 0.9375rem label; used for Contact in the header. Grows to 2.75rem at 40rem and below.
- **Current:** when a button links to the current page it empties to a lime outline with a lime label.
- **Copy:** see Code.
- **Copy address:** a ghost button with a copy icon beside every email button (contact page and the home page's closing call). It copies the address and reads "Copied" with a check icon for 2s, or "Copy failed" if the clipboard is refused. It keeps the width of its longest label, so nothing beside it moves, and a separate status message announces the result.

### Navigation
- **Header:** sticky bar on the ground colour with a hairline below; the owner's name at left in the display face, the page links, then the small Contact button. The Blog link always shows; the blog index says when nothing is published yet.
- **Links:** muted, 0.9375rem, no underline; text colour on hover. The current section's link is the text colour.
- **Sliding underline:** one 2px lime line sits under the current link and slides to the new one on navigation (0.45s on the system ease-out), fading in over 0.2s; it is positioned a frame before it is shown so it never slides in from the edge, and it follows resizes. Without scripts each current link carries its own 2px lime bottom border instead.
- **Mobile (40rem and below):** one sticky line: the name (it may wrap to two lines on the narrowest phones), the small Contact button, and a 2.75rem square menu button with a strong-line border (lime border and icon while open; the icon turns from three lines to a cross). The menu drops the page links over the content as full-width ruled rows, 3.25rem tall at 1.0625rem, muted with the current page in the text colour and led by a lime dot; it fades down 0.5rem over 0.25s (fade only with reduced motion). It closes on navigation, on Escape (focus returns to the button), and on a tap or keyboard focus outside the header. With very large browser text the name takes its own line and the header stops being sticky. Without scripts the header is not sticky and the links wrap to a full-width second line, spread evenly, 2.75rem tall.
- **Footer:** a hairline, then the owner's name and role at left and the Email, GitHub and LinkedIn icon links in a row at right, all muted at 0.9375rem.
- **Theme switch:** at the right end of the footer, a segmented control of three 16px icons (sun, moon, monitor) for Light, Dark and System, in 2rem squares (2.75rem at 40rem and below) inside a hairline frame with 0.5rem corners. Options are muted; hover turns them the text colour; the active one sits on Raised with an accent border and icon. They are native radio buttons, so arrow keys work, and each names itself on hover. Choosing fades the new theme in over the old across the whole page in 0.45s, and the fade stays with reduced motion. A choice reaches other open tabs and the browser's toolbar colour. It appears only when scripts run.
- **Skip link:** a lime chip that drops in at the top left on focus.
- **High contrast:** in forced-colours mode the current page, selected theme, pressed filter, current contents entry and built layers are restated in system colours, because backgrounds and transparent borders do not survive it.

### Rows (signature)
The site's unit of content, used for projects and posts. The whole row is one target: the title is the link and it stretches over the row, so assistive tech hears only the title as the link name.
- **Structure:** a list opened by a top hairline; each row closes with a bottom hairline. A muted meta cell (year or date) in a 7.5rem column, then a display-face title over a muted one-sentence summary (max 34rem). Post rows add a muted reading-time note in the label size.
- **Hover / Focus:** the row's bottom rule and its title turn lime, and an arrow beside the title fades in while sliding 0.375rem into place. Colour over 0.2s, the slide over 0.25s.
- **Empty:** a single muted sentence between two hairlines.
- **Filter:** above the project rows (and the post rows, once posts use two or more topics), a wrapping row of toggle buttons, "All" first and then each technology used by two or more projects, most common first. Each toggle is 2.375rem tall (2.75rem at 40rem and below), 0.875rem side padding, 0.375rem corners, a 1px line border, muted 500-weight label at 0.9375rem; hover lifts the border to line-strong and the label to text; the pressed toggle takes a lime border and label. A muted "N of M projects" count with tabular numerals sits at the right and is announced politely. Filtered-out rows are hidden; rows that return fade in over 0.35s. The choice is kept in the address (`?stack=`, `?tag=`). Without scripts every row shows.

### Layer marks (signature)
- **In a row:** four labels in a line (Interface, API, Data, Infra) at 0.9375rem, each led by a 0.5rem dot. Built: lime dot, text-colour label. Not built: hollow ring, muted label. Each carries a hidden "Built:" or "Not built:" prefix for assistive tech.
- **On a project page:** a ruled list, one layer per line: a 0.625rem dot, the layer name in a 7rem column, then a sentence on what was built. Built lines are text colour with the name at 600; unbuilt lines are muted at 400.
- **Layered pairs:** the tool lists on the home, about and résumé pages are ruled pairs whose term is a layer name in the text colour led by a 0.5rem lime dot. All four are lit, since these list tools, not a project's coverage. The home version runs the full column width; the others cap at 46rem.
- **Lighting in stack order:** built dots and their labels light one after another, Interface first. Each dot grows from 0.4 scale and from a hollow ring to solid lime while its label rises from muted to text, over 0.6s, 0.11s apart. The first list on a page lights on arrival after 0.4s (in a project list each row starts 0.08s after the one above); every other list lights once when half of it has scrolled into view. A list marked for arrival but off screen waits until it is seen. Unbuilt layers do not animate.

### Pairs and the side rail
- **Pairs:** ruled rows with a muted term in a 9rem column and the value beside it. Used for work history on the about page and, in layered form, for tools.
- **Résumé entry:** a muted period in an 11rem column, then an h3 and a muted bulleted list or line, opened by a top hairline.
- **Side rail:** at least 16rem wide, so a full web address fits, with the main column giving way on narrower screens. Stacked groups 1.5rem apart, left-aligned: an optional button, a definition list with a muted term over a text-colour value (1.125rem between pairs), a location line with a map pin, and icon links. On the contact page the same groups sit under the email button in a single column opened by a hairline.
- **Icon links:** a 16px icon and a label, stacked in a column with 0.75rem between them (in a row with 1.5rem in the footer). The icon is muted and the label inherits; both turn lime on hover. Used for Email, GitHub, LinkedIn, Résumé, "Visit the product" (arrow up-right) and "Read the code" (GitHub).
- **On this page:** a table of contents at the foot of the side rail on project pages, and under the meta line on posts (max 42rem). Shown when there are three or more sections. A muted "On this page" label over an ordered list opened by a 1px line on its left; each link is muted, 0.3125rem vertical padding (a 2.75rem tap height on phones), 1rem in from the line. Hover turns the label text colour; the section being read takes a 1px lime segment over the line and a text-colour label, and the end of the page counts as reaching the last section. Headings it links to are kept 6.5rem below the sticky header.
- **Meta lines:** the hero's location and availability line and a post's date, reading time and topics (led by a tag icon) are wrapping lines of muted label text, each item optionally led by an icon; availability is the text colour.

### Text links
- **More / Back:** muted 0.9375rem label with an arrow; on hover the label turns lime and the arrow slides 0.25rem in its direction of travel. Back uses the same arrow rotated. The RSS link on the blog index is a More link led by the RSS icon.
- **Next:** closes a project or post whenever there is another to go to. A link between two hairlines, max 46rem, in the display face at 1.75rem: a muted, regular-weight "Next:" then the title, with the arrow kept on the same line as the title's last word. On hover and focus the text and bottom rule turn lime and the arrow slides 0.25rem.
- **Inline:** links inside prose are lime with a 1px underline offset 0.2em.

### Prose
Rendered Markdown, used for post bodies, project write-ups and the about text.
- **Text:** 1.125rem at 1.7, max 38rem (code and images run to 42rem), in the text colour. Disc and decimal lists with muted markers, indented 1.25rem.
- **Blockquote:** a 1px strong-line rule on the left, 1.25rem of padding, muted text.
- **Figure:** an image on its own line becomes a figure at full prose width with a hairline border, 0.5rem corners and the raised colour behind it; its Markdown title becomes a muted caption in the label size, 0.75rem below.

### Project screenshot
One optional figure between a project's lede and its write-up, the full column width: the whole image at its own proportions, never cropped, with a hairline border, 0.5rem corners and the raised colour behind it, and an optional muted caption in the label size. Alt text is required, and the image's pixel size is given beside it so the space is reserved while it loads.

### Code
- **Inline:** Martian Mono on the raised surface with a hairline border, 0.25rem corners, 0.15em by 0.4em padding; the box is cloned across line breaks.
- **Block:** the same surface and border, 0.5rem corners, 1.25rem side and 1.125rem bottom padding, line-height 1.65, horizontal scroll with an in-palette scrollbar.
- **Copy strip:** the top 3rem of every block is kept clear of code, and a Copy button sits in its right corner, 0.5rem from the edges: 2rem tall, hairline border, raised fill, muted label in Funnel Sans at 0.9375rem, 0.25rem corners. It turns lime (border and label) on hover and nudges 1px when pressed. On success the label reads "Copied" for 1.6s; without clipboard access it selects the code and reads "Selected". It is hidden in print.
- **Syntax:** see Code tints under Colors. No italics or bold in highlighted code.

### Link preview cards
Generated 1200 by 630 images, one per page type, on the ground colour with 64px by 72px padding and three stacked bands:
- **Top:** a 16px lime dot, the owner's name in Funnel Display 600 and the role in muted Funnel Sans, all at 30px.
- **Middle:** the page title in Funnel Display 600 at 92px (68px when longer than 48 characters), line-height 1.04, text colour.
- **Bottom:** above a hairline, at 28px: on a project, the four layer marks (14px dots, lit or hollow, with labels); on the home page, the availability line in muted; on a post, the date and reading time in muted.

### Arrival
- **Page:** every page fades in over 0.3s on each navigation.
- **Home hero:** its four lines (name, pitch, actions, facts) rise 0.875rem while fading in over 0.7s, 0.07s apart.
- **Easing:** everything uses one curve, cubic-bezier(0.16, 1, 0.3, 1). State changes take 0.2s; arrow slides 0.25s.
- **Reduced motion:** transitions are instant; the hero lines fade together without rising or staggering; layer dots appear lit without scaling while their labels still fade to the text colour; the page fade stays.

## Do's and Don'ts

### Do:
- **Do** keep lime as the only hue, and spend it only on an action, the current location, a hover or focus state, a built layer, a prose link or a code keyword.
- **Do** list work and writing as ruled rows: a 7.5rem meta column, a display-face title, a muted summary, 1px rules in the line colour.
- **Do** show a layer's status with the filled dot or hollow ring and a text label together, with the hidden "Built:" / "Not built:" prefix.
- **Do** light layer dots in stack order, once per list, on arrival for the first list and on scroll for the rest.
- **Do** put facts and links about a page in the side rail, and on a project page move them above the write-up at 60rem and below.
- **Do** build hierarchy from size and the text/muted pair; headings are Funnel Display at 600, everything else Funnel Sans.
- **Do** draw every icon from the one set at 16px and 1.75 stroke, muted, to the left of a text label.
- **Do** keep highlighted code inside the palette: lime keywords, text-colour tints for the rest.
- **Do** keep motion to fades, colour changes (0.2s) and translations of at most 0.875rem on the one ease-out curve, and under reduced motion keep the fades and drop the movement.
- **Do** collapse every two-column grid to one column at 40rem and below and keep every text control at least 2.75rem tall there.
- **Do** keep the global focus outline: 2px lime, 3px offset.
- **Do** end a project or post with the Next link whenever there is another to go to.

### Don't:
- **Don't** introduce a second accent colour, a gradient, or a tinted panel.
- **Don't** put projects or posts in a card grid.
- **Don't** add shadows, blur or translucent layers; depth is a hairline.
- **Don't** use Martian Mono outside `code` and `pre`.
- **Don't** use the raised surface for anything but code and the bed behind an image.
- **Don't** use an icon without a label, mix in a second icon set, or fill an icon.
- **Don't** animate anything on scroll except the layer dots, or replay an arrival that has already played.
- **Don't** set text smaller than 0.9375rem outside code.
- **Don't** rely on the dot's colour alone to say whether a layer was built.
