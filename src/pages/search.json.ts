import { getCollection } from 'astro:content';
export async function GET() {
  const list = await getCollection('artikel', a => !a.data.draft);
  const data = list.map(a => ({ u: `/artikel/${a.id}/`, j: a.data.judul, k: a.data.kategori, t: (a.body ?? '').replace(/[#*|\[\]()>-]/g, ' ').slice(0, 400) }));
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
}
