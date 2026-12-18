import { getCollection } from 'astro:content';
export async function GET() {
  const list = await getCollection('artikel', a => !a.data.draft);
  const paths = ['/', '/artikel/', '/cuaca/', '/syarat/', '/privasi/', '/pengaduan/', ...list.map(a => `/artikel/${a.id}/`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(p => `<url><loc>https://gunung.camp${p}</loc></url>`).join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
