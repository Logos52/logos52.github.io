import type { APIRoute } from 'astro';
import { organicGraphEnabled } from '../organic-graph/flag';
import { readOrganicGraph } from '../organic-graph/graph';

export const GET: APIRoute = () => {
  if (!organicGraphEnabled()) return new Response(null, { status: 204 });
  return new Response(JSON.stringify(readOrganicGraph()), {
    headers: { 'Content-Type': 'application/json' },
  });
};
