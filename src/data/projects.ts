/**
 * Everything on the Projects page, sorted by what it does, in the order it appears.
 *
 * - To add a project, write its page in src/content/projects and list the file name here as `page`.
 *   The title and summary come from that file.
 * - A project without a page needs a `title` and a `line`. `links` are shown after the line, and `id`
 *   is only needed for projects listed under `featured` in site.config.ts.
 * - `coursework` is set smaller, in two columns, below the main projects of its group.
 */
export type Project =
  | { page: string }
  | { id?: string; title: string; line: string; links?: { label: string; url: string }[] };

export interface Group {
  title: string;
  projects?: Project[];
  coursework?: Project[];
}

export const groups: Group[] = [
  {
    title: 'Computer vision',
    projects: [
      {
        id: 'emotiva-v2',
        title: 'Emotiva V2',
        line: 'A model that predicts where people look in an image. Third of 36 models on the CAT2000 leaderboard in December 2026.',
        links: [{ label: 'Leaderboard', url: 'https://saliency.tuebingen.ai/results_CAT2000.html' }],
      },
      { page: 'lung-ultrasound' },
      { page: 'image-compression' },
    ],
    coursework: [{ page: 'vesuvius-scrolls' }, { page: 'visual-grounding' }],
  },
  {
    title: 'Language',
    projects: [{ page: 'bit' }, { page: 'virtual-intelligence' }, { page: 'attention-from-scratch' }],
    coursework: [
      { page: 'bitbot' },
      { page: 'clu' },
      { page: 'language-labs' },
    ],
  },
  {
    title: 'Machine learning',
    projects: [{ page: 'torch-omni-tool' }, { page: 'legion' }, { page: 'hydra' }, { page: 'cryp-tor' }],
    coursework: [{ page: 'stable-feature-boosting' }, { page: 'colored-mnist' }, { page: 'filtered-pca-ica' }],
  },
  {
    title: 'Agents and planning',
    projects: [{ page: 'the-grid' }],
    coursework: [{ page: 'delivery-agents' }, { page: 'ant-bus-planner' }],
  },
  {
    title: 'Electrical engineering',
    coursework: [
      { page: 'home-monitoring' },
      { page: 'greenhouse-controller' },
      { page: 'sensor-network' },
      { page: 'fpga-arcade-game' },
      { page: 'lte-coverage' },
      { page: 'signal-processing' },
      { page: 'plc-automation' },
      { page: 'lap-counter' },
      { page: 'telecom-plan' },
      { page: 'oven-control' },
    ],
  },
  {
    title: 'Apps',
    coursework: [{ page: 'greenhouse-app' }, { page: 'rent-a-car' }, { page: 'electric-car-fleet' }],
  },
];
