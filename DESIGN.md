---
name: Mateo Rodríguez
description: A dark, quiet room with one trail of light.
colors:
  glow: "#8be9ff"
  glow-light: "#0096af"
  ink: "#8be9ff"
  ink-light: "#005766"
  on-ink: "#050b0f"
  on-ink-light: "#ffffff"
  ink-soft: "#122938"
  ink-soft-light: "#dceefa"
  bg: "#050b0f"
  bg-light: "#f8fafc"
  surface: "#0c151b"
  surface-light: "#ffffff"
  sunken: "#0d171e"
  sunken-light: "#eaeff3"
  line: "#22333e"
  line-light: "#cad2d8"
  control: "#6a7d8a"
  control-light: "#76828b"
  text: "#e4edf2"
  text-light: "#0d171e"
  muted: "#9aaab6"
  muted-light: "#4b5a65"
  "yes": "#5b8dff"
  yes-light: "#2a5fd8"
  "no": "#f0743c"
  no-light: "#e2571f"
typography:
  name:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.55rem, 2.6vw, 2.1rem)"
    fontWeight: 300
    lineHeight: 1.12
    letterSpacing: "0.14em"
  display:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.9rem, 4vw, 3rem)"
    fontWeight: 300
    lineHeight: 1.12
    letterSpacing: "0.08em"
  display-as-written:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 3.6rem)"
    fontWeight: 300
    lineHeight: 1.12
    letterSpacing: "0"
  headline:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.012em"
  lead:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.2rem, 1.9vw, 1.4rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 400
    lineHeight: 1.2
  code:
    fontFamily: "JetBrains Mono, Courier New, monospace"
    fontSize: "0.84rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  control: "0.5rem"
  panel: "0.375rem"
  block: "0.3rem"
  code-inline: "0.125rem"
spacing:
  gutter: "clamp(1.25rem, 4.5vw, 3rem)"
  gap: "clamp(4rem, 9vw, 7.5rem)"
  menu-gap: "clamp(0.9rem, 5vw, 2.1rem)"
  split-stacked: "1.5rem"
  page-split-stacked: "1.75rem"
  split-columns: "3rem"
components:
  button-outlined:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.55rem 1.35rem"
  button-outlined-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  choice:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0.35rem 1rem"
  choice-hover:
    backgroundColor: "{colors.ink-soft}"
  choice-checked:
    backgroundColor: "{colors.ink-soft}"
    textColor: "{colors.ink}"
  appearance-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
    padding: "1.5rem"
  code-block:
    backgroundColor: "{colors.sunken}"
    typography: "{typography.code}"
    rounded: "{rounded.block}"
    padding: "1.1rem 1.3rem"
---

# Design System: Mateo Rodríguez

## Overview

**Creative North Star: "One Light in a Dark Room"**

The look is inspired by the film Tron: Legacy (2010). It takes the film's atmosphere and restraint: a blue-black room, thin lines and one source of light. It does not take the film's logo, lettering, vehicles or characters.

On the home page, a trail of light runs across a floor of large panels to the horizon. It draws itself once and stays still. Every other page has its title above a short, still strip of the same floor. Below that there is only text and hairlines.

The site opens in dark mode. Light mode is the same room in blue-white. The site has no slogan hero, no dashboard home page and no general neon effects.

**Key Characteristics:**

- One light colour at a time. The room around it never changes hue.
- Light is mostly drawn as thin lines. Solid fills are for the hovered button and chart bars.
- Thin, spaced capitals for titles and regular text, in one typeface.
- Hairline borders, small corners and outlined buttons.
- One horizon on every page. The trail is on the home page only.

## Colors

A blue-black room, cool greys and one pale light.

The values here are the default Cyan palette in dark mode, which is the default mode. Names ending in `-light` are the light mode values. In the code each pair is one CSS variable, for example `--bg`, which switches with `light-dark()`.

### Primary

- **Trail Cyan** (`glow`): light as decoration. It is used for the trail, the horizon, the lit floor panels, the menu light and the palette swatches.
- **Reading Cyan** (`ink`): light as information. It is used for links, buttons, selected choices, focus outlines, chart bars and curves, and code keywords. In dark mode it equals `glow`. In light mode it is darker, so that it can be read.
- **Dim Blue** (`ink-soft`): the background of choices when hovered or selected.

### Tertiary

- **Yes Blue** (`yes`) and **No Orange** (`no`): fixed data colours in the Bit answer chart.

### Neutral

- **Room Black** (`bg`): the page.
- **Panel Black** (`surface`): the Appearance panel and unselected choices.
- **Recess Black** (`sunken`): code backgrounds and empty bar tracks.
- **Seam Grey** (`line`): hairlines, table rules, floor seams and the panel border.
- **Control Grey** (`control`): borders of choices, swatch rings and chart axes.
- **Cool White** (`text`): headings and body text.
- **Haze Grey** (`muted`): descriptions, captions, metadata and "idk" dots.
- **Room Black on Light** (`on-ink`): text on an `ink` background, as on the hovered button.

### Palettes

A palette is one light colour in `site.config.ts`. Visitors can switch between them. `src/lib/theme.ts` works out `glow` and `ink` for light mode. All greys have a fixed hue (238 in OKLCH).

| Palette | Light (dark mode `glow` and `ink`) | Light mode `glow` | Light mode `ink` |
| --- | --- | --- | --- |
| Cyan (default) | `#8be9ff` | `#0096af` | `#005766` |
| Orange | `#ff9d45` | `#c56c00` | `#743d00` |
| Red | `#ff6a55` | `#d55948` | `#86281c` |
| White | `#eef3f5` | `#81878a` | `#4a4e4f` |

### Named Rules

**The One Light Rule.** Only one light colour is on screen at a time. The palette changes the light and never the room.

**The Build Checks Contrast Rule.** The build stops if a colour is too faint in any palette or mode. The minimum is 7:1 for text, 4.5:1 for muted text, links and text on `ink`, and 3:1 for `glow`, control borders and data colours.

**The Data Stays Fixed Rule.** Yes is always blue and no is always orange. Shape repeats the meaning: yes is a filled circle, no is a filled rounded square, idk is a hollow circle.

## Typography

**Display and Body Font:** Hanken Grotesk, with Helvetica Neue, Arial and sans-serif as fallbacks.
**Code Font:** JetBrains Mono, with Courier New and monospace as fallbacks.

Page titles are thin, and the headings below them are heavier so that they stay readable. Both fonts are kept in the repository and served by the site.

### Hierarchy

The root size is 106.25%, so 1rem is 17px at browser defaults. `textSize` changes it to 100% or 118.75%.

- **Name** (300, 1.55rem to 2.1rem, 1.12, spaced 0.14em): the person's name on the home page, in capitals. It is smaller than other page titles on purpose, because the scene leads there.
- **Display** (300, 1.9rem to 3rem, 1.12, spaced 0.08em): the titles of the other pages, in capitals.
- **Display as written** (300, 2.4rem to 3.6rem, 1.12): project names and note titles, in their own case. The larger size makes up for the lower case.
- **Headline** (400, 1.5rem, 1.15): section headings.
- **Title** (500, 1.2rem, 1.15): project titles, paper titles and small headings.
- **Lead** (400, 1.2rem to 1.4rem, 1.45): the sentence on the home page and the summary of a project.
- **Body** (400, 1rem, 1.6): running text, held to 34rem. Project lists are held to 36rem.
- **Label** (400, 0.9rem to 0.94rem): control labels, captions, tables and the compact project list.
- **Code** (400, 0.84rem, 1.6): code blocks. Inline code is 0.86em.

Weights of 600 and 700 are only for strong text, table row headings and key numbers. Numbers that change or line up use tabular figures.

### Named Rules

**The Capitals for Page Titles Rule.** Spaced capitals are for the name and page titles only. Project names and note titles keep their own case. Section headings and labels are never in capitals.

**The Thin Titles Rule.** Weight 300 is only for the name and page titles. Everything else is 400 or heavier.

**The Scene Leads Rule.** On the home page the floor is the largest thing on screen. The name stays smaller than the titles of the other pages.

## Layout

- **Container** (`.wrap`): content up to 72rem wide, plus the gutter. `width` changes it to 62rem or 84rem.
- **Split** (`.split`): one column on small screens. From 56rem it is 4fr and 7fr with a 3rem gap, aligned on first baselines. A heading or section menu is on the left and the content on the right.
- **Home page:** the name, then the job in lead size, then the degrees in muted body text, then the floor, then the selected work in a split. LinkedIn and GitHub are only in the footer.
- **Other pages:** the title, then the strip, then the content. A project page has its summary and links beside the title. On About, the Notes list and the 404 page, the text sits in the right column (`.aside`).
- **Floor:** the full window width. On the home page its height is 20.8% of that width, between 11rem and 30rem. The strip on other pages is 6.5rem high, or 5.6% of the width on windows wider than about 1860px, so the horizon stays above the fade.
- **Sections:** on Projects and Papers a hairline divides them (`.ruled`), with 2.5rem to 3.75rem above it and 1.75rem to 2.25rem below. `gap` is the space above the footer.
- **Sticky left column:** headings on Projects and the section menu on a project page stay in view from 56rem.
- **Projects page:** groups by what the project does, with links to them beside the title. The main projects of a group come first in a single column, then its coursework as a compact list in two columns from 56rem.
- **Wide tables:** below 40rem they scroll in their own box or become stacked rows.

### Named Rules

**The Quiet Home Rule.** The home page has the name, the job, the degrees, the floor, four projects and two links onwards. It has no slogan, no charts and no buttons.

## Elevation & Depth

Pages are flat, with hairlines between areas. The floor is the only place with drawn depth.

### Shadow Vocabulary

- **Panel lift** (`box-shadow: 0 1rem 3rem rgb(0 0 0 / 0.22)`): the Appearance panel only.
- **Trail glow** (`drop-shadow` of 1.5px and 7px in `glow`): the core of the trail, in dark mode only.
- **Travel bloom** (`drop-shadow` from 6px to 0 in `glow`): the menu light while it moves, in dark mode only.
- **Selected ring** (`box-shadow: inset 0 0 0 1px var(--ink)`): makes the border of a selected choice 2px.
- **Swatch ring** (`box-shadow: 0 0 0 1px var(--control)`): the outline of a palette swatch.
- **Marker halo** (`box-shadow: 0 0 0 2px var(--bg)`): separates the baseline mark from the bar behind it.

### Named Rules

**The Trail Glows Alone Rule.** Only the trail has a lasting blurred glow. The one exception is the menu light, which has a small bloom while it travels and none at rest. Text, buttons, borders and charts never glow.

## Shapes

- **Line of light:** the only ornament. It appears as the trail, the horizon under each title and the menu light.
- **Ring:** the site's mark. It is the favicon and the shape of the palette swatches. The favicon is always cyan.
- **Corners:** small, and set by `--radius` (0.5rem). Panels use 0.75 of it, code blocks and images 0.6, and inline code 0.25. `corners` can change it to 0 or 1.4rem.
- **Borders:** 1px, or 2px on a selected choice.

## Components

### Floor (signature)

A floor of large panels in perspective, fading into a horizon line. It is plain SVG made at build time, and it is hidden from screen readers. There are two versions.

**Home page:** a trail turns four times on its way to the horizon.

- **Trail:** a thin core, nearly white in dark mode, on a wall that fades downwards. Below it are a dim line at the foot and a faint reflection.
- **Opening:** the trail draws itself once in 2.2 seconds, in three wipes that follow its path. Then it stays still.
- **Mouse:** panels near the mouse fill softly (0.6s fade, 0.9s ease-out drift). Touch screens do not have this.
- **Reduced motion:** the finished trail is there from the start, and no panels light up.

**Strip:** a still piece of the floor and horizon under every other page title. It has no trail and does not react to the mouse.

### Navigation

One row of links above a hairline. Home is at the left edge, and Projects, Papers and About are at the right. The person's name is not in the header.

- **Current page:** a short 2px light on the hairline, 1.25rem wider than the label at each side, with faded ends. Forced colours use an underline.
- **Travel:** after a navigation, the light moves from the previous tab to the new one, in either direction. Its tail stretches and then catches up. On a first visit it comes from the left edge of the window. It takes 0.4 to 0.95 seconds, depending on distance.
- **No travel:** it does not run with reduced motion, or between pages of the same section.
- **Page changes:** the menu stays in place while the rest of the page fades.
- **Hover:** a thin underline.
- **Small screens:** `menu-gap` shrinks and there is no menu button.

### Links

Underlined, 1px thick, in ink, and 2px on hover. Menu and footer links use the text colour and are underlined only on hover. Focus is a 2px ink outline, 3px away.

### Buttons

- **Outlined:** a 1px ink outline with ink text and no fill. It fills with ink on hover (0.2s). Nothing uses it at the moment: LinkedIn and GitHub are plain footer links.
- **Text button:** Appearance, Reset and Close look like plain text and gain an underline on hover.

### Choices

Radio buttons shown as a row of outlined boxes, at least 2.5rem high, with a muted legend above. The selected one has ink text, a 2px ink border and a dim blue background. The Appearance panel and the Bit chart use the same control.

### Work list

A title, a muted description, then named links. There are no boxes, images or tags.

- A title is a link only when the project has a page on this site.
- Links that leave the site come after the description and say what they open, such as "Code" or "Leaderboard".
- Each of those links has an accessible name that includes the project title.

### Appearance panel

A floating panel opened from the footer. It holds the light or dark setting, the palettes, Reset and Close. The choice is saved in the browser and applied before the first paint.

### Tables and code

Tables have thin row rules and no vertical lines. Code is text colour on the sunken background, with ink for keywords and constants. Only comments are muted.

### Charts

- **Answer dots:** one mark per question or fixed number of questions, with counts below. Pointing at an answer fades the others in its group. Changes take 0.3 seconds, plus delays of up to 0.45 seconds.
- **Accuracy bars:** ink bars with the number above. An upright mark shows the score for always giving the most common answer.
- **Line chart** (`LineChart.astro`): drawn at build time. The main series is a 2.5px ink line and the second is a 2px muted line. A row above the plot is both the legend and the readout. Pointing at the plot moves a vertical cursor from step to step. Short ticks along the bottom can mark events. A caption and a "Show the numbers" table follow.
- **Snake plot:** an ink curve next to a dashed reference line, with a slider and a written value.

Every chart also gives its main values as text. Charts belong on project pages.

## Do's and Don'ts

### Do:

- **Do** add a palette by copying one line in `site.config.ts` with a `light` colour.
- **Do** use the CSS variables from `src/lib/theme.ts`, so every palette and both modes keep working.
- **Do** use `ink` for anything people read or press, and `glow` only for decoration.
- **Do** link a project title only to a page on this site, and name external links after the description.
- **Do** end opening motion within five seconds, keep it still afterwards, and show the finished state at once for reduced motion.
- **Do** give all footer links the same size.
- **Do** use `LineChart.astro` for new line charts, with the most important series first.
- **Do** give every data colour a matching shape or written label.
- **Do** start new pages with `Title.astro`, and set `asWritten` for names that have their own case.
- **Do** build page content on the 4fr and 7fr split.

### Don't:

- **Don't** make the name on the home page larger than the other page titles.
- **Don't** put a slogan, charts or statistics panels on the home page.
- **Don't** put the trail on other pages or add a second scene. Other pages use the still strip.
- **Don't** use capitals for section headings, labels or project names.
- **Don't** add glow to text, buttons, borders or charts, or to the menu light at rest.
- **Don't** show two light colours together, except as swatches in the Appearance panel.
- **Don't** use the film's logo, lettering, vehicles or characters.
- **Don't** change the blue and orange of the Bit chart to match a palette.
- **Don't** put projects in cards.
- **Don't** load fonts, scripts or images from a third party.
