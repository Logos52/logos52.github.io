import { layoutFlat } from '../lib/flat-graph';
import { DEFAULT_DOMAIN } from '../lib/types';
import { nodeOf } from './source';

function edgeOf(source: string, target: string) {
  return { source, target };
}

function graphData(nodes: ReturnType<typeof nodeOf>[], links: ReturnType<typeof edgeOf>[]) {
  return {
    nodes: nodes.map((node) => ({
      slug: node.id,
      title: node.title,
      domain: DEFAULT_DOMAIN,
      type: '',
    })),
    edges: links,
  };
}

function flatOptions() {
  return { width: 10, height: 10, limit: 0, labels: false };
}

function withLook(node: ReturnType<typeof nodeOf>, hit: ReturnType<typeof layoutFlat>['nodes'][number] | undefined) {
  return { ...node, color: hit ? hit.color : '#9a9a9a', r: hit ? hit.r : 2.4 };
}

export function styledNodes(nodes: ReturnType<typeof nodeOf>[], links: ReturnType<typeof edgeOf>[]) {
  const laid = layoutFlat(graphData(nodes, links), flatOptions());
  const bySlug = new Map(laid.nodes.map((node) => [node.slug, node]));
  return nodes.map((node) => withLook(node, bySlug.get(node.id)));
}
