import { defineSite } from './src/lib/site-schema';

/**
 * The one file to edit to change how the site looks and what it shows.
 *
 * - Anything left as '' is hidden, so nothing half-finished ever appears.
 * - Typos and unknown options stop the build with a message that names the option.
 */
export default defineSite({
  // ---------- who ----------
  name: 'Mateo Rodríguez',
  // The line under the name on the home page.
  job: {
    title: 'AI research / engineering',
    company: 'Emotiva',
    url: 'https://www.emotiva.ai/en/',
    // These two are not shown on the page. Only search engines read them.
    place: 'Milan, Italy',
    focus: 'computer vision',
  },
  // Listed under the job on the home page. `now` is the school's current name, if it has changed.
  education: [
    { degree: 'Master’s in Artificial Intelligence Systems', school: 'University of Trento', url: 'https://www.unitn.it/en' },
    {
      degree: 'Bachelor’s in Computer and Electronics Engineering',
      school: 'Universidade de Leiria e Oeste',
      url: 'https://www.ulo.pt/en/',
    },
  ],
  // Shown by search engines and link previews.
  description:
    'Mateo Rodríguez. AI research / engineering at Emotiva in Milan, Italy, working on computer vision. Projects, papers and contact.',
  url: 'https://mateo-drr.github.io',
  language: 'en',

  // ---------- links (footer) ----------
  links: {
    linkedin: 'https://www.linkedin.com/in/mateodrr',
    github: 'https://github.com/Mateo-drr',
    scholar: '',
    huggingface: '',
    email: '', // public once filled in, and spam bots will find it
    cv: '', // e.g. '/cv.pdf', with the file placed in public/
  },
  // Anything else: { label: 'PyPI', url: 'https://…' }
  extraLinks: [],

  // ---------- look ----------
  theme: {
    mode: 'dark', // 'system' | 'light' | 'dark'
    palette: 'cyan', // any id from `palettes` below
    corners: 'soft', // 'sharp' | 'soft' | 'round'
    width: 'normal', // 'narrow' | 'normal' | 'wide'
    textSize: 'normal', // 'small' | 'normal' | 'large'
  },

  /**
   * A palette is one colour: the light. Links, buttons and everything that glows are worked out from
   * it. The room and the text stay the same. The build fails if any of it would be too faint to see.
   * To add one, copy a line. The city behind the pages uses the four ids below, so keep them.
   * These four are the colours of Sam, Clu's followers, the Black Guard and Kevin Flynn in ggsci, a chart
   * palette inspired by Tron: Legacy (github.com/nanxstats/ggsci). They are not official values.
   */
  palettes: {
    cyan: { label: 'Cyan', light: '#6ee2ff' },
    orange: { label: 'Orange', light: '#f79d1e' },
    red: { label: 'Red', light: '#ff410d' },
    white: { label: 'White', light: '#d0dfe6' },
  },

  // What visitors can change from "Appearance" in the footer. [] removes the button.
  visitorControls: ['mode', 'palette'],

  // ---------- structure ----------
  // Pages with nothing published in them are left out on their own.
  nav: ['projects', 'papers', 'notes', 'pages'],
  // Projects on the home page, in order: an `id` or `page` from src/data/projects.ts.
  featured: ['emotiva-v2', 'lung-ultrasound', 'torch-omni-tool', 'bit'],

  sourceUrl: 'https://github.com/Mateo-drr/mateo-drr.github.io', // '' hides "Site source"
});
