import { PROYECTOS } from '../data/proyectos.js';
import { u } from '../data/sitio.js';
export const GET = ({ site }) => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...PROYECTOS.map(p => `proyectos/${p.slug}/`)].map(r => `  <url><loc>${new URL(u(r), site).href}</loc></url>`).join('\n')}\n</urlset>\n`,
  { headers: { 'Content-Type': 'application/xml' } });
