/**
 * Everything on the Projects page, in the order it appears.
 *
 * - To add a project, copy an entry. Only `title` and `line` are required.
 * - `links`: shown by name after the description. Leave it out if there is nothing to open.
 * - `page`: the file name of a full write-up in src/content/projects. Its title and summary are used,
 *   and the title links to it.
 * - `id`: only needed for projects listed under `featured` in site.config.ts.
 * - `compact`: sets a group smaller and in two columns, for work that matters less.
 */
export type Project =
  | { page: string }
  | { id?: string; title: string; line: string; links?: { label: string; url: string }[] };

export interface Group {
  title: string;
  note?: string;
  compact?: boolean;
  projects: Project[];
}

const github = (repository: string) => ({ label: 'Code', url: `https://github.com/${repository}` });

export const groups: Group[] = [
  {
    title: 'Research',
    projects: [
      {
        id: 'emotiva-v2',
        title: 'Emotiva V2',
        line: 'A model that predicts where people look in an image. Third of 36 models on the CAT2000 leaderboard in December 2026.',
        links: [{ label: 'Leaderboard', url: 'https://saliency.tuebingen.ai/results_CAT2000.html' }],
      },
      {
        id: 'lung-ultrasound',
        title: 'Lung ultrasound robot',
        line: 'Reads ultrasound images to help a robot arm hold its probe at a right angle to the lining of the lungs. My master’s thesis.',
        links: [github('Mateo-drr/ALU-Autonomous-Lung-Ultrasound'), { label: 'Published abstract', url: 'https://doi.org/10.1121/10.0040273' }],
      },
    ],
  },
  {
    title: 'Personal',
    projects: [
      { page: 'torch-omni-tool' },
      { page: 'bit' },
      { page: 'legion' },
      { page: 'virtual-intelligence' },
      { page: 'attention-from-scratch' },
      { page: 'cryp-tor' },
    ],
  },
  {
    title: 'Master’s degree',
    note: 'University of Trento, 2022 to 2025',
    compact: true,
    projects: [
      {
        title: 'Vesuvius scrolls',
        line: 'A 3D model that looks for text in X-ray scans of a burnt, unopened scroll, for the Vesuvius Challenge. With Nicola Debole.',
        links: [github('debryu/VesuviusScrolls')],
      },
      {
        title: 'Visual grounding',
        line: 'Finds the object that a sentence describes in an image, using CLIP, BERT and attention. With Nicola Debole.',
        links: [github('debryu/Visual-Grounding')],
      },
      {
        title: 'Stable Feature Boosting',
        line: 'A replication of “Spuriosity Didn’t Kill the Classifier”, on using unreliable features without being misled by them.',
        links: [github('Mateo-drr/StableFeatureBoosting')],
      },
      {
        title: 'Delivery agents',
        line: 'Agents that plan their routes and compete in a delivery game. With Nicola Debole.',
        links: [github('debryu/Autonomous-Software-Agents')],
      },
      {
        title: 'Ant bus planner',
        line: 'Replans Trento’s bus routes with ant colony optimization.',
        links: [github('Mateo-drr/AntsBusPlanner')],
      },
      {
        title: 'CLU',
        line: 'A chatbot based on GPT-2, trained on WhatsApp messages to imitate a person.',
        links: [github('Mateo-drr/CLU')],
      },
      {
        title: 'Bitbot',
        line: 'A voice assistant that looks up live cryptocurrency information and adapts to the user’s interests.',
      },
      {
        title: 'Filtered PCA and ICA',
        line: 'Splits a song into its instruments with filters and classical statistics. With Zhengji Li.',
        links: [github('Mateo-drr/FilteredP-ICA')],
      },
    ],
  },
  {
    title: 'Bachelor’s degree',
    note: 'Instituto Politécnico de Leiria, 2018 to 2021',
    compact: true,
    projects: [
      {
        title: 'Image compression',
        line: 'A convolutional autoencoder that beats JPEG on SSIM, a measure of visual similarity. It began as my bachelor’s thesis.',
        links: [github('Mateo-drr/CompressiveCAE')],
      },
      {
        title: 'Home monitoring',
        line: 'Climate and security sensors built with an ESP32, a PIC microcontroller and a Raspberry Pi.',
        links: [github('Mateo-drr/IoT_HomeSecurity-Monitoring')],
      },
      {
        title: 'Sensor network',
        line: 'Two Pycom boards that share data over MQTT, LoRa and Bluetooth.',
        links: [github('Mateo-drr/MQTT-LoRa-BLEcoms')],
      },
      {
        title: 'FPGA arcade game',
        line: 'An arcade game written in VHDL.',
        links: [github('Mateo-drr/FPGA_arcadeGame')],
      },
      {
        title: 'Greenhouse app',
        line: 'An Android app with a live feed from a greenhouse simulated on a LoPy board.',
        links: [github('Mateo-drr/PDM')],
      },
      {
        title: 'Greenhouse controller',
        line: 'Real-time greenhouse control on an ESP32 running FreeRTOS.',
        links: [github('Mateo-drr/FreeRTOSGrenhouse')],
      },
      {
        title: 'Mobile coverage',
        line: 'A simulation of LTE coverage in a small urban area.',
        links: [github('Mateo-drr/LTEsim')],
      },
      {
        title: 'Oven control',
        line: 'A PID controller that keeps an oven at its set temperature.',
      },
    ],
  },
];
