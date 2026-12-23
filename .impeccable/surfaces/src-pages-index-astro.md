---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/layouts/Base.astro","src/pages/projects/index.astro","src/pages/papers.astro"]
---

# Home and whole site: replacement visual world

Mode: Experience. Audience: recruiters, ML practitioners and researchers, often for one minute on a laptop in daylight.
Job: see who Mateo is, scan the work, open a paper or project, reach LinkedIn or GitHub.
Request, 22 December 2026: replace the slogan headline, the typeface and the busy home page with something calm and well made; add the papers and the other projects from the CV. Decisions were delegated, so no decision page was served.
Proof: CAT2000 rank, published abstract, two talks, 24 projects from the CV.
Constraints: static Astro, no third-party requests, no self-promotion, both colour modes, reduced motion respected.

## Direction contract

- **THESIS:** A dark, quiet room with one trail of light, after the film Tron: Legacy (2010). The name stands above the horizon in small, thin capitals, so that the scene leads; the trail runs from the viewer across a tiled floor and away. It takes the film's atmosphere and restraint, not its logo, lettering, vehicles or characters. Refuses the slogan hero, the dashboard home page and the generic neon developer page.
- **OWN-WORLD:** The room is always the same blue-black, or blue-white in light mode, like the white apartment in the film. One light colour at a time: pale cyan by default, orange, red or white. Hairlines, small corners, outlined buttons. Hanken Grotesk, light spaced capitals for titles, regular for text. Large floor panels, not a fine grid. Glow stays only on the trail, whose core is nearly white; the menu light has a small bloom while it travels. The line of light is the only ornament: the trail, the horizon under every page title, the menu light that marks the current page. The ring is the mark: favicon and colour swatches.
- **STORY:** The visitor reads the name and one sentence while the trail draws itself once, scans four works, then opens Projects, Papers or LinkedIn.
- **FIRST VIEWPORT:** Menu on a hairline, with a short light under the current page. The name on one line, smaller than the titles of other pages, the job and, below it, the two degrees in muted text. No buttons: LinkedIn and GitHub are in the footer. Below them the horizon and the floor, full width, about 30% of the height. The first two works are in view.
- **FORM:** seed: none (pinned). The user asked for a design inspired by Tron: Legacy. That pins the world; the layout of the first screen was decided here. It replaced two earlier versions from the same day, based on 1962 programmed art.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: on load the trail draws itself once, in just over two seconds, and then stays still. Floor tiles near the mouse light up softly. In the menu, the light travels from the previous tab to the new one in under a second. Reduced motion shows the finished trail and the menu light in place at once.
Build path: code-led, no image generation available.
