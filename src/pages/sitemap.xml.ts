import { getCollection } from 'astro:content';
export async function GET() {
  const docs = await getCollection('docs');
  const paths = ['/', '/docs/', ...docs.filter((d) => d.id !== 'index').map((d) => `/${d.id.replace(/\/readme$/i, '')}/`)];
  const unique = [...new Set(paths)].sort();
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${unique.map((p) => `  <url><loc>https://repo-template.bardenhagen.xyz${p}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
