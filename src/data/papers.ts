/** Everything on the Papers page, in the order it appears. `me` is shown in bold among the authors. */
export const me = 'M. Rodríguez';

export interface Paper {
  title: string;
  authors: string[];
  venue: string; // journal, conference or university, set in italics
  details?: string; // volume and pages, or place
  year?: number; // leave out if it isn't known
  kind?: string; // e.g. 'Oral presentation'
  doi?: string;
  link?: { label: string; url: string };
  reports?: Record<string, string>; // for each PDF in public/reports, its name without .pdf and the link text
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
        title: 'Lung Ultrasound Feature Extraction and Analysis for Autonomous Probe Orientation Control',
        authors: ['M. Rodríguez'],
        venue: 'Università degli Studi di Trento',
        year: 2025,
        kind: 'Master’s thesis',
        reports: { 'lung-ultrasound': 'Thesis' },
        link: { label: 'Project', url: '/projects/lung-ultrasound/' },
      },
      {
        title: 'A2VO: Aprendizagem Automática para Codificação de Vídeo Omnidirecional',
        language: 'pt',
        translation: 'Machine learning for coding omnidirectional video',
        authors: ['G. Lopes', 'M. Rodríguez'],
        venue: 'Instituto Politécnico de Leiria',
        year: 2021,
        kind: 'Bachelor’s thesis',
        reports: { 'image-compression': 'Thesis in Portuguese' },
        link: { label: 'Project', url: '/projects/image-compression/' },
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
  {
    title: 'Master’s coursework',
    note: 'As handed in, without student numbers and other private details',
    papers: [
      {
        title: 'Recreating Stable Feature Boosting',
        authors: ['M. Rodríguez'],
        venue: 'Università degli Studi di Trento',
        year: 2024,
        reports: { 'stable-feature-boosting': 'Report' },
        link: { label: 'Project', url: '/projects/stable-feature-boosting/' },
      },
      {
        title: 'Bitbot, a chatbot for live cryptocurrency data',
        authors: ['M. Rodríguez'],
        venue: 'Università degli Studi di Trento',
        year: 2024,
        reports: { bitbot: 'Report' },
        link: { label: 'Project', url: '/projects/bitbot/' },
      },
      {
        title: 'RepMode and the Vesuvius scrolls',
        authors: ['N. Debole', 'M. Rodríguez'],
        venue: 'Università degli Studi di Trento',
        year: 2023,
        reports: { 'vesuvius-scrolls-report': 'Report', 'vesuvius-scrolls': 'Slides' },
        link: { label: 'Project', url: '/projects/vesuvius-scrolls/' },
      },
      {
        title: 'Delivery agents',
        authors: ['M. Rodríguez', 'N. Debole'],
        venue: 'Università degli Studi di Trento',
        details: 'Autonomous Software Agents',
        year: 2023,
        reports: { 'delivery-agents': 'Report' },
        link: { label: 'Project', url: '/projects/delivery-agents/' },
      },
      {
        title: 'Ant bus planner',
        authors: ['M. Rodríguez'],
        venue: 'Università degli Studi di Trento',
        details: 'Bio-Inspired Artificial Intelligence',
        year: 2023,
        reports: { 'ant-bus-planner': 'Report' },
        link: { label: 'Project', url: '/projects/ant-bus-planner/' },
      },
      {
        title: 'CLU, a chatbot that writes like me',
        authors: ['M. Rodríguez'],
        venue: 'Università degli Studi di Trento',
        year: 2023,
        reports: { clu: 'Report' },
        link: { label: 'Project', url: '/projects/clu/' },
      },
      {
        title: 'Separating musical instruments in songs',
        authors: ['M. Rodríguez', 'Z. Li'],
        venue: 'Università degli Studi di Trento',
        year: 2023,
        reports: { 'filtered-pca-ica': 'Slides' },
        link: { label: 'Project', url: '/projects/filtered-pca-ica/' },
      },
      {
        title: 'Ethical dilemmas in autonomous cars',
        authors: ['M. Rodríguez', 'M. Negrete', 'Z. Li'],
        venue: 'Università degli Studi di Trento',
        details: 'without one example',
        year: 2022,
        reports: { 'self-driving-ethics-report': 'Report', 'self-driving-ethics': 'Slides' },
      },
    ],
  },
  {
    title: 'Bachelor’s coursework',
    note: 'As handed in, without student numbers and other private details',
    papers: [
      {
        title: 'Tracking small animals with GPS and other radio systems',
        authors: ['M. Rodríguez'],
        venue: 'Instituto Politécnico de Leiria',
        details: 'Seminars',
        year: 2021,
        reports: { 'animal-tracking': 'Report in Portuguese' },
      },
      {
        title: 'Home monitoring',
        authors: ['G. Lopes', 'M. Rodríguez'],
        venue: 'Instituto Politécnico de Leiria',
        details: 'Electronic Systems for the Internet of Things',
        year: 2021,
        reports: { 'home-monitoring': 'Report in Portuguese' },
        link: { label: 'Project', url: '/projects/home-monitoring/' },
      },
      {
        title: 'LTE coverage',
        authors: ['G. Lopes', 'M. Rodríguez'],
        venue: 'Instituto Politécnico de Leiria',
        details: 'Mobile Communications',
        year: 2021,
        reports: { 'lte-coverage': 'Report in Portuguese' },
        link: { label: 'Project', url: '/projects/lte-coverage/' },
      },
      {
        title: 'Greenhouse controller',
        authors: ['G. Lopes', 'M. Rodríguez'],
        venue: 'Instituto Politécnico de Leiria',
        details: 'Embedded Computing Systems',
        year: 2021,
        reports: { 'greenhouse-controller': 'Report in Portuguese' },
        link: { label: 'Project', url: '/projects/greenhouse-controller/' },
      },
      {
        title: 'Sensor network',
        authors: ['G. Lopes', 'M. Rodríguez'],
        venue: 'Instituto Politécnico de Leiria',
        details: 'Sensor Networks',
        year: 2020,
        reports: { 'sensor-network': 'Report in Portuguese' },
        link: { label: 'Project', url: '/projects/sensor-network/' },
      },
      {
        title: 'FPGA arcade game',
        authors: ['G. Lopes', 'M. Rodríguez'],
        venue: 'Instituto Politécnico de Leiria',
        details: 'Programmable Electronics',
        year: 2020,
        reports: { 'fpga-arcade-game': 'Report in Portuguese' },
        link: { label: 'Project', url: '/projects/fpga-arcade-game/' },
      },
      {
        title: 'Oven control',
        authors: ['M. Rodríguez', 'J. D. Sánchez'],
        venue: 'Instituto Politécnico de Leiria',
        details: 'Instrumentation and Control Laboratory',
        year: 2020,
        reports: { 'oven-control': 'Report in Portuguese' },
        link: { label: 'Project', url: '/projects/oven-control/' },
      },
      {
        title: 'Box sorter and moving bridge',
        authors: ['M. Rodríguez', 'J. D. Sánchez'],
        venue: 'Instituto Politécnico de Leiria',
        details: 'Process Automation',
        year: 2020,
        reports: {
          'box-sorter': 'Box sorter report in Portuguese',
          'moving-bridge': 'Bridge report in Portuguese',
        },
        link: { label: 'Project', url: '/projects/plc-automation/' },
      },
      {
        title: 'Three-phase rectifiers and DC-DC converters',
        authors: ['M. Rodríguez', 'J. D. Sánchez', 'A. B. Pérez'],
        venue: 'Instituto Politécnico de Leiria',
        details: 'Power Electronics',
        year: 2020,
        reports: { 'power-converters': 'Report in Portuguese' },
      },
      {
        title: 'Audio over a noisy channel',
        authors: ['M. Rodríguez'],
        venue: 'Instituto Politécnico de Leiria',
        details: 'Telecommunications Fundamentals',
        year: 2020,
        reports: { 'signal-processing': 'Report in Portuguese' },
        link: { label: 'Project', url: '/projects/signal-processing/' },
      },
      {
        title: 'Lap counter',
        authors: ['J. D. Sánchez', 'M. Rodríguez'],
        venue: 'Instituto Politécnico de Leiria',
        details: 'Microprocessors',
        year: 2020,
        reports: { 'lap-counter': 'Report in Portuguese' },
        link: { label: 'Project', url: '/projects/lap-counter/' },
      },
      {
        title: 'Electric car fleet',
        authors: ['M. Rodríguez', 'J. D. Sánchez'],
        venue: 'Instituto Politécnico de Leiria',
        details: 'Programming',
        year: 2019,
        reports: { 'electric-car-fleet': 'Report in Portuguese' },
        link: { label: 'Project', url: '/projects/electric-car-fleet/' },
      },
    ],
  },
];
