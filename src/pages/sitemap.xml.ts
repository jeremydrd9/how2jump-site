import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../consts';
import { HEIGHTS, PUBLISHED, heightUrl } from '../lib/dunk';

export const GET: APIRoute = async () => {
  const guides = (await getCollection('guides')).filter((g) => !g.data.draft);
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const last = guides.map((g) => iso(g.data.updated)).sort().pop() ?? PUBLISHED;
  const urls: [string, string, number][] = [
    ['/', last, 1.0], ['/tools/dunk-calculator/', PUBLISHED, 0.9], ['/guides/', last, 0.8], ['/about/', PUBLISHED, 0.3], ['/privacy/', PUBLISHED, 0.2], ['/terms/', PUBLISHED, 0.2],
    ...HEIGHTS.map((h) => [heightUrl(h), PUBLISHED, 0.6] as [string, string, number]),
    ...guides.map((g) => [`/guides/${g.id}/`, iso(g.data.updated), 0.7] as [string, string, number]),
  ];
  const body = urls.map(([loc, lastmod, p]) => `  <url>\n    <loc>${SITE + loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${p.toFixed(1)}</priority>\n  </url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
