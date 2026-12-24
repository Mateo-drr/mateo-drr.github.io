# mateo-drr.github.io

Personal site, built with [Astro](https://astro.build) and published by GitHub Pages at <https://mateo-drr.github.io>.

## First publish

1. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to `main`. The **Actions** tab shows the build, which takes a minute or two.

After that, every push to `main` updates the site. If a build fails, the version already online stays up and the Actions log says what to fix.

## Change things

| To change | Edit |
| --- | --- |
| Name, job, links, colours, corners, widths, menu, which projects are on the home page | [`site.config.ts`](site.config.ts) |
| The Projects page | `src/data/projects.ts` |
| The Papers page | `src/data/papers.ts` |
| A project's own page | `src/content/projects/*.mdx`, listed with `page` in `src/data/projects.ts` |
| The About page | `src/content/pages/about.md` |
| Notes (blog posts) | `src/content/notes/*.md` |
| Bit's results | `src/data/bit.json` |
| Curves on the other project pages | `legion.json`, `virtual-intelligence.json` and `attention.json` in `src/data`, drawn by `src/components/LineChart.astro` |
| The things to try on the project pages | `src/components/demos/`, one file each, with their numbers in `src/data/`. The first lines of each file say what it is |
| The city behind the pages: how strong and how blurred it is | `src/components/City.astro`, and `.veil` in `src/styles/global.css` |
| The city itself | `tools/city.cpp` draws the pictures in `src/assets/city/`, one for each colour of light; its first lines say how |
| Anything else about the design | `src/styles/global.css` and `src/components/` |

**To add a project**, copy `src/content/projects/_template.mdx`, then list its file name in `src/data/projects.ts` under the group it belongs to. **To add a paper**, copy an entry in `src/data/papers.ts`.

**To mark a project as under development**, write `status: In development` at the top of its page. The tag then appears on the page and in the lists. When it is done, write something else, such as `status: Finished`.

**To add a report to a project**, name the PDF like the page (`public/reports/clu.pdf` for `clu.mdx`) and add a line such as `report: Report in Portuguese` at the top of the page. The link and the file size appear by themselves. For several PDFs, write `report:` and then one indented line for each, as in `plc-automation.mdx`. Check the PDF for student numbers, addresses and photos first, because anyone can open it.

**To add a page or a note**, copy a file in its folder (each has a template), rename it and set `draft: false`. The file name becomes the address. Drafts and empty sections never appear online. “Notes” joins the menu once one note is not a draft.

**To add a palette**, copy a line in `palettes` in `site.config.ts`. It is one colour, the light. The build works out the rest for dark and light, and stops with an explanation if anything would be too faint. The roads and most buildings of the city take the new colour too. The other buildings and the haze use the ids `cyan`, `orange`, `red` and `white`, so keep those four.

**To add photos to a project page**, put them in `src/assets/projects/` and copy the `<Photos>` part of `home-monitoring.mdx`. A click enlarges them. To switch between pictures, copy `<Pictures>` from `lte-coverage.mdx`, and to compare two with a line to drag, `<Compare>` from `vesuvius-scrolls.mdx`. For a YouTube video, copy `<Videos>` from `the-grid.mdx` and save a frame of it next to the photos. **For any other file**, put it in `public/`. `public/cv.pdf` is served at `/cv.pdf`.

## Preview on your computer

You can edit and push without installing anything. To see changes first, install [Node.js](https://nodejs.org) 24 and run:

```bash
npm install
npm run dev      # http://localhost:4321, updates as you type, shows drafts
npm run build    # the same checks GitHub runs
npm run check    # type errors
```

`public/social.png` is the picture shown when the site is shared. It is a plain image, so replace it if your name, job or the design changes. Its colours, and those of `public/favicon.svg`, don't follow the palette.

## Credits

Fonts are Hanken Grotesk and JetBrains Mono, both under the SIL Open Font License. Their licenses are in `src/assets/fonts/`.
