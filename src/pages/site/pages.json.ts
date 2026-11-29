import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { deriveTitle } from '../../lib/note';
import { slugToUrl } from '../../lib/slug';

export const GET: APIRoute = async () => {
  const notes = await getCollection('notes');
  const pages = notes
    .filter((n) => n.id.startsWith('wiki/'))
    .map((n) => ({ t: deriveTitle(n.data, n.id, n.body), u: slugToUrl(n.id) }));
  return new Response(JSON.stringify(pages), {
    headers: { 'Content-Type': 'application/json' },
  });
};
