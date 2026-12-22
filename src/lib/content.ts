import { getCollection } from 'astro:content';
import site from '../../site.config';
import { groups, type Project } from '../data/projects';

// Drafts show up in `npm run dev` and are left out of the published site.
const visible = (entry: { data: { draft: boolean } }) => import.meta.env.DEV || !entry.data.draft;

export const getProjects = () => getCollection('projects', visible);

export const getNotes = async () =>
  (await getCollection('notes', visible)).sort((a, b) => +b.data.date - +a.data.date);

export const getPages = async () =>
  (await getCollection('pages', visible)).sort((a, b) => a.data.order - b.data.order);

export interface Work {
  id: string | undefined;
  title: string;
  line: string;
  page?: string;
  links: { label: string; url: string }[];
}

/** The groups in src/data/projects.ts, with write-ups filled in from src/content/projects. */
export async function getWork(): Promise<{ title: string; note?: string; compact?: boolean; projects: Work[] }[]> {
  const pages = await getProjects();
  const fill = (project: Project): Work => {
    if (!('page' in project)) {
      return { id: project.id, title: project.title, line: project.line, links: project.links ?? [] };
    }
    const page = pages.find((p) => p.id === project.page);
    if (!page) {
      throw new Error(
        `\n\nsrc/data/projects.ts lists the page "${project.page}", but there is no published src/content/projects/${project.page}.mdx\n`,
      );
    }
    return { id: page.id, title: page.data.title, line: page.data.summary, page: `/projects/${page.id}/`, links: [] };
  };
  return groups.map((group) => ({ ...group, projects: group.projects.map(fill) }));
}

export async function getFeatured(): Promise<Work[]> {
  const all = (await getWork()).flatMap((group) => group.projects);
  return site.featured.map((id) => {
    const project = all.find((p) => p.id === id);
    if (project) return project;
    throw new Error(`\n\nsite.config.ts: featured lists "${id}", which is not in src/data/projects.ts\n`);
  });
}

export async function getNav(): Promise<{ label: string; href: string }[]> {
  const items = {
    projects: async () => [{ label: 'Projects', href: '/projects/' }],
    papers: async () => [{ label: 'Papers', href: '/papers/' }],
    notes: async () => ((await getNotes()).length ? [{ label: 'Notes', href: '/notes/' }] : []),
    pages: async () => (await getPages()).map((p) => ({ label: p.data.title, href: `/${p.id}/` })),
  };
  return (await Promise.all(site.nav.map((name) => items[name]()))).flat();
}

const linkNames = {
  linkedin: 'LinkedIn', github: 'GitHub', scholar: 'Google Scholar',
  huggingface: 'Hugging Face', email: 'Email', cv: 'CV',
} as const;

export const profileLinks = [
  ...(Object.keys(linkNames) as (keyof typeof linkNames)[])
    .filter((key) => site.links[key])
    .map((key) => ({
      label: linkNames[key] as string,
      url: key === 'email' ? `mailto:${site.links.email}` : site.links[key],
    })),
  ...site.extraLinks,
];

export const formatDate = (date: Date, style: 'day' | 'month' = 'day') =>
  new Intl.DateTimeFormat(site.language, {
    year: 'numeric', month: 'long', timeZone: 'UTC', ...(style === 'day' && { day: 'numeric' }),
  }).format(date);
