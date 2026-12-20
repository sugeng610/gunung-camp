import { getCollection } from 'astro:content';
import gunung from '../data/gunung.json';
export async function GET() {
  const list = await getCollection('artikel', a => !a.data.draft);
  const data = list.map(a => ({ u: `/artikel/${a.id}/`, j: a.data.judul, k: a.data.kategori, t: (a.body ?? '').replace(/[#*|\[\]()>-]/g, ' ').slice(0, 400) }));
  gunung.forEach(g => data.push({ u: `/gunung/${g.id}/`, j: `${g.nama} (halaman gunung)`, k: 'Gunung', t: `${g.wilayah} ${g.kata.join(' ')} cuaca basecamp` }));
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
}
