import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Lists the home page and the case studies shown on it (same filter as
// src/pages/index.astro), so unlisted pages stay out of search results.
export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://azzum.studio');
  const projects = (await getCollection('projects'))
    .filter((project) => project.slug !== 'orion-wealthtech')
    .sort((a, b) => a.data.order - b.data.order);

  const urls = [
    new URL('/', base).href,
    ...projects.map((project) => new URL(`/${project.slug}.html`, base).href),
  ];

  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n') +
    '\n</urlset>\n';

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
