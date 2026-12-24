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

- **THESIS:** A quiet city at night behind calm text, after the film Tron: Legacy (2010). The theme belongs to the background: the city stays still while the page moves over it, and text blurs it. It takes the film's atmosphere and restraint, not its logo, lettering, vehicles or characters. Refuses the slogan hero, the dashboard home page, the generic neon developer page and any showpiece at the top of a page. On 23 December 2026 it replaced a floor with one large trail of light, which the user found too flashy.
- **OWN-WORLD:** The darkness is always the same blue-black, or blue-white in light mode. One light colour for the interface: pale cyan by default, orange, red or white. Hairlines, small corners. Hanken Grotesk, light spaced capitals for titles, regular for text. The city is a picture made for this site by `tools/city.cpp`: cyan haze, roads and most buildings in the chosen palette, and the other buildings in a mix of all four colours. The menu light that marks the current page is the only thing that moves. The ring is the mark: favicon and colour swatches.
- **STORY:** The visitor reads the name and one sentence above the skyline, scrolls through four works while the city goes out of focus, then opens Projects, Papers or LinkedIn.
- **FIRST VIEWPORT:** Menu on a hairline, with a short light under the current page. The name on one line, smaller than the titles of other pages, the job and, below it, the two degrees in muted text, all over the dark sky. No buttons: LinkedIn and GitHub are in the footer. The city fills the rest, and the first work shows at the bottom, over a soft veil.
- **FORM:** seed: none (pinned). The user asked for a design inspired by Tron: Legacy. That pins the world; the layout of the first screen was decided here. It replaced two earlier versions from the same day, based on 1962 programmed art.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: as the page moves up, a veil under the text blurs the city. Every other page has the city out of focus from the start. In the menu, the light travels from the previous tab to the new one in under a second. Reduced motion shows the menu light in place at once.
Build path: code-led, no image generation available.
