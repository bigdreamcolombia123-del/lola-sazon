import { getCollection } from 'astro:content';

export async function GET() {
  const reposteria = await getCollection('reposteria');
  const comidas = await getCollection('comidas');
  const todos = [...reposteria, ...comidas].map(p => ({
    nombre: p.data.nombre,
    precio: p.data.precio,
    foto: p.data.foto,
    categoria: p.data.categoria,
  }));
  return new Response(JSON.stringify(todos), {
    headers: { 'Content-Type': 'application/json' },
  });
}
