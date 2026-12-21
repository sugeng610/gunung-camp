import { getCollection } from 'astro:content';
import gunung from '../data/gunung.json';
export async function GET() {
  const list = await getCollection('artikel', a => !a.data.draft);
  const statis = ['/', '/artikel/', '/gunung/', '/wisata/', '/panduan/', '/keselamatan/', '/cuaca/', '/cerita/', '/tanya-jawab/', '/tentang/', '/syarat/', '/privasi/', '/pengaduan/'];
  const u = (loc: string, mod?: Date) => `<url><loc>https://gunung.camp${loc}</loc>${mod ? `<lastmod>${mod.toISOString().slice(0, 10)}</lastmod>` : ''}</url>`;
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${statis.map(p => u(p)).join('')}${gunung.map(g => u(`/gunung/${g.id}/`)).join('')}${list.map(a => u(`/artikel/${a.id}/`, a.data.tanggal)).join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
