---
name: Mateo Rodríguez
description: A dark, quiet city at night, behind calm text.
colors:
  glow: "#6ee2ff"
  glow-light: "#0096b1"
  ink: "#6ee2ff"
  ink-light: "#005767"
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
  panel: "1.25rem"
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

**Creative North Star: "A Quiet City at Night"**

The look is inspired by the film Tron: Legacy (2010). It takes the film's atmosphere and restraint: blue-black darkness, thin lines and few colours of light. It does not take the film's logo, lettering, vehicles or characters.

On the home page, a dark city of towers and thin lights stands behind the text. It stays in place while the page moves over it, and the text blurs it. On every other page the same city is out of focus from the start. Nothing in it moves.

The site opens in dark mode. Light mode is the same city, drawn on blue-white. The site has no slogan hero, no dashboard home page and no general neon effects.

**Key Characteristics:**

- One light colour for the interface and most of the city. The darkness and the haze never change hue.
- Light is mostly drawn as thin lines. Solid fills are for the hovered button and chart bars.
- Thin, spaced capitals for titles and regular text, in one typeface.
- Hairline borders, small corners and outlined buttons. Only the floating panel is rounder.
- One city behind every page: in focus on the home page, out of focus elsewhere.

## Colors

A blue-black room, cool greys and one pale light.

The values here are the default Cyan palette in dark mode, which is the default mode. Names ending in `-light` are the light mode values. In the code each pair is one CSS variable, for example `--bg`, which switches with `light-dark()`.

### Primary

- **City Cyan** (`glow`): light as decoration. It is used for the lights of the city, the menu light and the palette swatches.
- **Reading Cyan** (`ink`): light as information. It is used for links, buttons, selected choices, focus outlines, chart bars and curves, and code keywords. In dark mode it equals `glow`, except in red, where it is a little lighter. In light mode it is darker, so that it can be read.
- **Dim Blue** (`ink-soft`): the background of choices when hovered or selected.

### Tertiary

- **Yes Blue** (`yes`) and **No Orange** (`no`): fixed data colours in the Bit answer chart.

### Neutral

- **Room Black** (`bg`): the page.
- **Panel Black** (`surface`): the Appearance panel and unselected choices.
- **Recess Black** (`sunken`): code backgrounds and empty bar tracks.
- **Seam Grey** (`line`): hairlines, table rules and the panel border.
- **Control Grey** (`control`): borders of choices, swatch rings and chart axes.
- **Cool White** (`text`): headings and body text.
- **Haze Grey** (`muted`): descriptions, captions, metadata and "idk" dots.
- **Room Black on Light** (`on-ink`): text on an `ink` background, as on the hovered button.

### Palettes

A palette is one light colour in `site.config.ts`. Visitors can switch between them. `src/lib/theme.ts` works out `glow` and `ink` for light mode. All greys have a fixed hue (238 in OKLCH).

| Palette | Light (dark mode `glow` and `ink`) | Light mode `glow` | Light mode `ink` |
| --- | --- | --- | --- |
| Cyan (default) | `#6ee2ff` | `#0096b1` | `#005767` |
| Orange | `#f79d1e` | `#bb7300` | `#6e4100` |
| Red | `#ff410d` (`ink` is `#ff6d4d`) | `#d55b40` | `#852915` |
| White | `#d0dfe6` | `#778992` | `#434f55` |

The four colours come from ggsci, a chart palette inspired by the film: Sam, Clu's followers, the Black Guard and Kevin Flynn. They are not official values.

### Named Rules

**The One Light Rule.** The interface has one light colour at a time: the palette. Only the city mixes colours. Its roads and about two thirds of its buildings follow the palette, and the other buildings keep one of the four colours. The palette never changes the darkness, the sky or the haze.

**The Build Checks Contrast Rule.** The build stops if a colour is too faint in any palette or mode. The minimum is 7:1 for text, 4.5:1 for muted text, links and text on `ink`, and 3:1 for `glow`, control borders and data colours.

**The Data Stays Fixed Rule.** Yes is always blue and no is always orange. Shape repeats the meaning: yes is a filled circle, no is a filled rounded square, idk is a hollow circle.

## Typography

**Display and Body Font:** Hanken Grotesk, with Helvetica Neue, Arial and sans-serif as fallbacks.
**Code Font:** JetBrains Mono, with Courier New and monospace as fallbacks.

Page titles are thin, and the headings below them are heavier so that they stay readable. Both fonts are kept in the repository and served by the site.

### Hierarchy

The root size is 106.25%, so 1rem is 17px at browser defaults. `textSize` changes it to 100% or 118.75%.

- **Name** (300, 1.55rem to 2.1rem, 1.12, spaced 0.14em): the person's name on the home page, in capitals. It is smaller than other page titles on purpose, because the city leads there.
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

**The City Leads Rule.** On the home page the city is the largest thing on screen. The name stays smaller than the titles of the other pages.

## Layout

- **Container** (`.wrap`): as wide as the window, with side padding that holds the content to 72rem. `width` changes it to 62rem or 84rem.
- **Split** (`.split`): one column on small screens. From 56rem it is 4fr and 7fr with a 3rem gap, aligned on first baselines. A heading or section menu is on the left and the content on the right.
- **Home page:** the name, then the job in lead size, then the degrees in muted body text, then open space for the city, then the selected work in a split. The first project shows at the bottom of the first screen. LinkedIn and GitHub are only in the footer.
- **Other pages:** the title, then the content. A project page has its summary and links beside the title. On About, the Notes list and the 404 page, the text sits in the right column (`.aside`).
- **City:** fixed, and as large as the window. It is at least 50rem high, and higher on narrow phones, so that the skyline stays below the name and the degrees.
- **Sections:** on Projects and Papers a hairline divides them (`.ruled`), with 2.5rem to 3.75rem above it and 1.75rem to 2.25rem below. `gap` is the space above the footer.
- **Sticky left column:** headings on Projects and the section menu on a project page stay in view from 56rem.
- **Projects page:** groups by what the project does, with links to them beside the title. The main projects of a group come first in a single column, then its coursework as a compact list in two columns from 56rem.
- **Wide tables:** below 40rem they scroll in their own box or become stacked rows.

### Named Rules

**The Quiet Home Rule.** The home page has the name, the job, the degrees, the city, four projects and two links onwards. It has no slogan, no charts and no buttons.

## Elevation & Depth

Pages are flat, with hairlines between areas. Depth comes from the city behind them: in focus where there is no text, blurred where there is.

### Shadow Vocabulary

- **Panel lift** (`box-shadow: 0 1rem 3rem rgb(0 0 0 / 0.22)`): the Appearance panel only.
- **Veil** (`.veil`: 50% `bg` over a 9px blur of the city): under the selected work and the footer of the home page. Its top edge fades in over 9rem. It is solid for people who ask for less transparency.
- **Frosted panel** (70% `surface` over an 18px blur): the Appearance panel only. It is solid for people who ask for less transparency.
- **Out of focus** (`blur(9px)` at half strength): the city on every other page. It matches the veil.
- **Travel bloom** (`drop-shadow` from 6px to 0 in `glow`): the menu light while it moves, in dark mode only.
- **Selected ring** (`box-shadow: inset 0 0 0 1px var(--ink)`): makes the border of a selected choice 2px.
- **Swatch ring** (`box-shadow: 0 0 0 1px var(--control)`): the outline of a palette swatch.
- **Marker halo** (`box-shadow: 0 0 0 2px var(--bg)`): separates the baseline mark from the bar behind it.

### Named Rules

**The Text on Dark Rule.** Text never lies on a part of the city that is in focus, except the calm sky above it. The city never brings text below 4.5:1, in any palette or mode.

**The City Glows Alone Rule.** Only the lights of the city have a soft glow, and it is part of the picture. The one exception is the menu light, which has a small bloom while it travels and none at rest. Text, buttons, borders and charts never glow.

## Shapes

- **Line of light:** thin lines on the edges of towers and streets, and the menu light. There is no other ornament.
- **Ring:** the site's mark. It is the favicon and the shape of the palette swatches. The favicon is always cyan.
- **Corners:** small, and set by `--radius` (0.5rem). The floating panel uses 2.5 times that (at most 1.5rem), code blocks and images 0.6, and inline code 0.25. `corners` can change it to 0 or 1.4rem.
- **Borders:** 1px, or 2px on a selected choice.

## Components

### City (signature)

A dark, open city seen from above (`City.astro`): wide roads that run to the horizon, one that bends across them, low blocks, dark parks, and a few groups of towers, the tallest to the right. The roads show more than the buildings. It is hidden from screen readers.

- **Colours:** the sky and the haze are always cyan. The roads and most buildings take the chosen palette. The other buildings are cyan, orange, red or white, at random, and keep their colour.
- **Pictures:** one grey picture for each colour of light, in a wide set and a set for phones (170 KB for the wide set and 80 KB for phones, and each visitor loads one set). They say how much of that light there is, and the page uses them as masks over the `glow` of each palette. They are made to be stacked in a fixed order. `tools/city.cpp` draws them. Nothing in them comes from the film or from a third party.
- **Clear:** on the home page, at 86% strength in dark mode and 75% in light mode. The veil covers it as the page moves up.
- **Soft:** on every other page, blurred by 9px and at half of that strength.
- **Still:** it doesn't move with the page, the mouse or time, so it needs no version for reduced motion.
- **Left out:** when printing, with forced colours, and in browsers without `mask-mode`.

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

A title, a muted description, then named links. There are no boxes or images.

- A title is a link only when the project has a page on this site.
- A project under development has an “In development” tag after its title: small ink text in a thin ink outline, never filled. It is the only tag. Finished projects have none. A project can be released and still have it, like torch-omni-tool. On the project's own page it stands before the start date.
- Links that leave the site come after the description and say what they open, such as "Code" or "Leaderboard".
- Each of those links has an accessible name that includes the project title.

### Appearance panel

A floating, frosted panel with round corners, opened from the footer. Text and photos can pass behind it, so everything in it uses `text`, not `muted`, except the selected choices. It holds the light or dark setting, the palettes, Reset and Close. The choice is saved in the browser and applied before the first paint.

### Tables and code

Tables have thin row rules and no vertical lines. Code is text colour on the sunken background, with ink for keywords and constants. Only comments are muted.

### Charts

- **Answer dots:** one mark per question or fixed number of questions, with counts below. Pointing at an answer fades the others in its group. Changes take 0.3 seconds, plus delays of up to 0.45 seconds.
- **Accuracy bars:** ink bars with the number above. An upright mark shows the score for always giving the most common answer.
- **Line chart** (`LineChart.astro`): drawn at build time. The main series is a 2.5px ink line and the second is a 2px muted line. A row above the plot is both the legend and the readout. Pointing at the plot moves a vertical cursor from step to step. Short ticks along the bottom can mark events. A caption and a "Show the numbers" table follow.
- **Snake plot:** an ink curve next to a dashed reference line, with a slider and a written value.

- **Curves** (`demos/Curves.astro`): several line charts in one place, with choices to switch between them. The main line is ink, the second is a muted line and the third is dashed.
- **Bars** (`demos/Bars.astro`): thin ink bars with the value at the end. With two values per item, the first is muted.

Every chart also gives its main values as text. Charts belong on project pages.

### Figures to try

Most project pages have a figure that can be tried out, in `src/components/demos/`. They share the class `demo` and the same order from top to bottom: controls, one sentence that says what just happened, the picture, and a muted caption. Some put the sentence under the picture.

- **Controls** are the choices, a slider with its name and value (`Dial.astro`) or an outlined button (`.act`), at least 2.5rem high.
- **The sentence** is announced to screen readers and keeps its height, so nothing jumps.
- **The caption** says where it comes from: the project's own rules or data, values traced from a report, or a drawing made for the page.
- **Movement** starts only with a button, and stops when the figure is off screen.
- **Pictures** can be switched (`Pictures.astro`), compared with a line to drag (`Compare.astro`) or enlarged with a click (`Photos.astro`).
- **Videos** are links to YouTube with a frame stored on this site (`Videos.astro`). Never embed the player, because it loads trackers.
- **Colours** are the site's own. The exceptions are pictures, and things whose colour is a fact: the game, the world of The Grid, the painted digits and the traffic light.

## Do's and Don'ts

### Do:

- **Do** add a palette by copying one line in `site.config.ts` with a `light` colour.
- **Do** use the CSS variables from `src/lib/theme.ts`, so every palette and both modes keep working.
- **Do** use `ink` for anything people read or press, and `glow` only for decoration.
- **Do** link a project title only to a page on this site, and name external links after the description.
- **Do** keep the background still. Motion is only for the menu light and for things people press.
- **Do** give all footer links the same size.
- **Do** use `LineChart.astro` for new line charts, with the most important series first.
- **Do** use the project's real rules or numbers in a figure, and say in the caption what is simulated or drawn.
- **Do** give every data colour a matching shape or written label.
- **Do** start new pages with `Title.astro`, and set `asWritten` for names that have their own case.
- **Do** build page content on the 4fr and 7fr split.

### Don't:

- **Don't** make the name on the home page larger than the other page titles.
- **Don't** put a slogan, charts or statistics panels on the home page.
- **Don't** animate the city, or add a second scene or a large graphic to the top of a page.
- **Don't** put text over the city in focus. Use the veil or the soft city.
- **Don't** use capitals for section headings, labels or project names.
- **Don't** add glow to text, buttons, borders or charts, or to the menu light at rest.
- **Don't** show two light colours together, except in the city and as swatches in the Appearance panel.
- **Don't** tint the sky or the haze with the palette. They are always cyan.
- **Don't** use the film's logo, lettering, vehicles or characters.
- **Don't** change the blue and orange of the Bit chart to match a palette.
- **Don't** put projects in cards.
- **Don't** load fonts, scripts or images from a third party.
