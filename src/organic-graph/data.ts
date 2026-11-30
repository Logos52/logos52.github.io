import type { APIRoute } from 'astro';
import { readOrganicGraph } from './graph';

export const GET: APIRoute = () => {
  return new Response(JSON.stringify(readOrganicGraph()), {
    headers: { 'Content-Type': 'application/json' },
  });
};
