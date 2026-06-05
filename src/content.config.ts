import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const reposteria = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reposteria' }),
  schema: z.object({
    nombre: z.string(),
    precio: z.string(),
    categoria: z.enum(['torta', 'cupcake']),
    foto: z.string(),
    descripcion: z.string().optional(),
    destacado: z.boolean().optional().default(false),
  }),
});

const comidas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/comidas' }),
  schema: z.object({
    nombre: z.string(),
    precio: z.string(),
    categoria: z.enum(['pasaboca']),
    foto: z.string(),
    descripcion: z.string().optional(),
    destacado: z.boolean().optional().default(false),
  }),
});

export const collections = { reposteria, comidas };
