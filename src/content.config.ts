import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const reposteria = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reposteria' }),
  schema: z.object({
    nombre: z.string(),
    precio: z.string(),
    categoria: z.enum(['torta-sencilla', 'torta-infantil', 'torta-especial', 'torta-cumpleaños', 'cupcake-sencillo', 'cupcake-tematico', 'otro']),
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
    categoria: z.enum(['pasaboca', 'almuerzo', 'cena', 'ensalada', 'otro']),
    foto: z.string(),
    descripcion: z.string().optional(),
    destacado: z.boolean().optional().default(false),
  }),
});

export const collections = { reposteria, comidas };
