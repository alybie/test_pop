/**
 * Brique générique : construction d'un réseau de waypoints.
 * Réutilisable tel quel pour les futurs quartiers (Résidentiel, Verger, Plage).
 */

export function ringNodes(radius, count, prefix, phase = 0) {
  return Array.from({ length: count }, (_, index) => {
    const angle = phase + (index / count) * Math.PI * 2;
    return {
      id: `${prefix}${index}`,
      position: [Math.cos(angle) * radius, 0, Math.sin(angle) * radius],
    };
  });
}

export function createGraph(nodes, links) {
  const graph = {};
  nodes.forEach((node) => {
    graph[node.id] = { ...node, links: [] };
  });
  links.forEach(([from, to]) => {
    if (!graph[from] || !graph[to]) return;
    if (!graph[from].links.includes(to)) graph[from].links.push(to);
    if (!graph[to].links.includes(from)) graph[to].links.push(from);
  });
  return graph;
}