import file from '../data/home-hmap.json' with { type: 'json' };

function edgePair(pair: (typeof file.edges)[number]) {
  return { left: pair[0], right: pair[1] };
}

export const drawn = {
  width: file.width,
  height: file.height,
  nodes: file.nodes,
  edges: file.edges.map((pair) => edgePair(pair)),
};
