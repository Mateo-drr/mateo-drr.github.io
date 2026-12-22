import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import site from '../../site.config';
import { getNotes } from '../lib/content';

// /rss.xml, only once there is something to subscribe to.
export async function getStaticPaths() {
  return (await getNotes()).length > 0 ? [{ params: { feed: 'rss' } }] : [];
}

export const GET: APIRoute = async () =>
  rss({
    title: site.name,
    description: site.description,
    site: site.url,
    items: (await getNotes()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: `/notes/${id}/`,
    })),
  });
