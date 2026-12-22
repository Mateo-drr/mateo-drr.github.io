/** Everything on the Papers page, in the order it appears. `me` is shown in bold among the authors. */
export const me = 'M. Rodríguez';

export interface Paper {
  title: string;
  authors: string[];
  venue: string; // journal, conference or university, set in italics
  details?: string; // volume and pages, or place
  year: number;
  kind?: string; // e.g. 'Oral presentation'
  doi?: string;
  link?: { label: string; url: string };
  language?: string; // for a title that isn't in English, e.g. 'pt'
  translation?: string;
}

export const sections: { title: string; note?: string; papers: Paper[] }[] = [
  {
    title: 'Published',
    papers: [
      {
        title:
          'On the optimization of pleural line scanning through automatic robot assisted lung ultrasound, an experimental study',
        authors: ['F. Mento', 'M. Rodríguez', 'L. Demi'],
        venue: 'The Journal of the Acoustical Society of America',
        details: '158(4 Suppl.), A104',
        year: 2025,
        kind: 'Meeting abstract',
        doi: '10.1121/10.0040273',
      },
    ],
  },
  {
    title: 'Talks',
    papers: [
      {
        title:
          'On the Automatic Scanning of Pleural Line through Robot Assisted Lung Ultrasound: An Experimental Study',
        authors: ['F. Mento', 'M. Rodríguez', 'E. Lamon', 'L. Palopoli', 'L. Demi'],
        venue: 'International Lung Ultrasound Symposium',
        details: 'Trento, Italy',
        year: 2025,
        kind: 'Oral presentation',
      },
      {
        title: 'Towards Autonomous Probe Placement for Robotised Lung Ultrasound',
        authors: ['E. Lamon', 'M. Rodríguez', 'F. Mento', 'L. Demi', 'L. Palopoli'],
        venue: 'International Lung Ultrasound Symposium',
        details: 'Trento, Italy',
        year: 2025,
        kind: 'Oral presentation',
      },
    ],
  },
  {
    title: 'Theses',
    papers: [
      {
        title: 'Lung Ultrasound Feature Extraction & Probe Positioning',
        authors: ['M. Rodríguez'],
        venue: 'Università degli Studi di Trento',
        year: 2025,
        kind: 'Master’s thesis',
        link: { label: 'Code', url: 'https://github.com/Mateo-drr/ALU-Autonomous-Lung-Ultrasound' },
      },
      {
        title: 'Aprendizagem Automática para Codificação de Vídeo Omnidirecional',
        language: 'pt',
        translation: 'Machine learning for coding omnidirectional video',
        authors: ['M. Rodríguez'],
        venue: 'Instituto Politécnico de Leiria',
        year: 2021,
        kind: 'Bachelor’s thesis',
        link: { label: 'Code', url: 'https://github.com/Mateo-drr/CompressiveCAE' },
      },
    ],
  },
  {
    title: 'Acknowledged in',
    note: 'For acquiring the ultrasound data',
    papers: [
      {
        title:
          'On the interception of the optimal imaging plane for pleural line scanning with automatic robot assisted lung ultrasound: an experimental study',
        authors: ['F. Mento', 'L. Demi'],
        venue: 'The Ultrasound Journal',
        details: '18, 18302',
        year: 2026,
        doi: '10.5826/TUJ.2026.18302',
      },
    ],
  },
];
