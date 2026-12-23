# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences, with no order of priority between them:

- **Hiring people:** recruiters and technical hiring managers deciding whether to contact Mateo.
- **ML practitioners:** people who found torch-omni-tool or Bit and want to judge it, then use it.
- **Researchers:** academics and possible collaborators checking methods, results and interests.

## Product Purpose

The personal site of Mateo Rodríguez. It exists so that recruiters, and others interested in the work, can find Mateo, judge what is there and get in touch.

A visit succeeds when the visitor contacts Mateo, about a job, freelance work, research or the projects.

## Positioning

Most of the work is about where to look: Emotiva V2 predicts where people look in an image, the master's thesis works out where an ultrasound probe should point, and the visual grounding project finds the object a sentence describes.

The site shows the work itself, including where it fails. Bit's page has its wrong answers, its limits and a dot for every test question. torch-omni-tool's page has a working plot of one of its layers and a list of known limits.

## Operating Context

- Astro site, published by GitHub Pages at <https://mateo-drr.github.io> on every push to `main`.
- Mateo does all commits and pushes. Prepared changes stay in the working tree.
- Content is Markdown, MDX and JSON under `src/`. Settings are in `site.config.ts`.
- Drafts and empty sections never appear online, including their menu links.

## Capabilities and Constraints

**Published now**

- Home page with four selected projects, a Projects page sorted by kind of project (computer vision, language, machine learning, agents and planning, electrical engineering, apps), a page for every project with public code, a Papers page and an About page.
- An "Appearance" panel in the footer where visitors change light or dark mode and the palette.

**Built, but with nothing published**

- Notes (blog, with RSS): only a draft placeholder.

**Rules**

- **Honest results:** weak scores, wrong answers and known limits are published next to the good numbers.
- **No third parties:** no trackers and no outside font services. Fonts are served from the site itself.
- **Contact is through LinkedIn and GitHub.** Mateo did not choose to make an email address public, so don't add one.
- **No self-promotion:** the site states facts and results. It does not say "open to offers" or ask for work.
- **Projects and papers** are the ones on Mateo's CV, plus Bit. Don't add others without being asked. Name co-authors where a project had them.
- **A quiet home page:** a name, one sentence and a few projects. No slogan, and no charts.

**Current behaviour, not permanent rules**

- The build fails if a palette makes text too faint.
- Look and structure can be changed in `site.config.ts` and, in part, by visitors.

**Terminology**

- Bit answers "yes", "no" or "idk", with "idk" in lower case.

**Open decisions**

- Whether to add a CV. `links.cv` is empty. A public version should leave out the phone number and email address.

## Brand Commitments

- Name: Mateo Rodríguez.
- Project names are written "Bit" and "torch-omni-tool".

## Evidence on Hand

- **Projects:** the order and groups are in `src/data/projects.ts`; the pages are in `src/content/projects`. They cover the CV, the public repositories, and three repositories shared with Nicola Debole.
- **Papers:** one published meeting abstract, two talks, two theses and one acknowledgement in `src/data/papers.ts`. Both DOIs were checked on 22 December 2026.
- **Bit:** results from 2 December 2026 in `src/data/bit.json`, explained in `src/content/projects/bit.mdx`. The best version scores 91% on questions like its training data. A different version is best on news texts it never trained on, at 64%. Each model was trained once.
- **Bit's code:** the public repository holds an earlier version than the one that produced these results. `linksNote` in `bit.mdx` says so and should be deleted once the current code is pushed.
- **torch-omni-tool:** on PyPI, with public documentation and code. Facts are in `src/content/projects/torch-omni-tool.mdx`.
- **Background:** `src/content/pages/about.md`, written from Mateo's CV of December 2026, which is not in the repository. It links one published conference study.
- **Current job:** "AI research / engineering" at Emotiva, named and linked on the About page.
- **Emotiva V2:** third of 36 models on all seven metrics of the [CAT2000 leaderboard](https://saliency.tuebingen.ai/results_CAT2000.html), checked on 22 December 2026. The rank changes when models are added, so check it again before reusing it.

There are no testimonials, client names or download counts in the repository. Don't invent any. The few photos (`src/assets/projects/`) and the reports (`public/reports/`) come from the projects themselves.

## Product Principles

1. **Make contact possible.** Someone convinced by the work should not have to search for a way to reach Mateo.
2. **Serve all three audiences.** A hiring manager on a short visit and a researcher checking a method should both find what they need.
3. **Show the failures with the successes.** A result is published with the limits that apply to it.
4. **Keep the visit private.** Nothing on the page reports to, or loads from, a third party.

## Accessibility & Inclusion

No standard has been set. The site currently checks palette contrast at build time (7:1 for main text, 4.5:1 for muted text and links), respects reduced motion, and has a skip link and visible keyboard focus.
