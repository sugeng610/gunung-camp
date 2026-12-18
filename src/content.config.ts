import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const artikel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artikel' }),
  schema: z.object({
    judul: z.string(),
    kategori: z.enum(['Keselamatan', 'Perlengkapan', 'Kesehatan & Fisik', 'Alam & Etika', 'Gunung', 'Wisata']),
    tanggal: z.coerce.date(),
    draft: z.boolean().default(true),
    foto: z.string().optional(),
    kredit_foto: z.string().optional(),
  }),
});
export const collections = { artikel };
