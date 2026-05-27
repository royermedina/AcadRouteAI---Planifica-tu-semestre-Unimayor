/**
 * Algoritmos de grafos: BFS, DFS, Dijkstra, centralidad, componentes.
 */
const GraphAlgorithms = {
  buildAdjacency(nodes, edges, directed = false) {
    const adj = {};
    nodes.forEach((n) => {
      adj[n] = [];
    });
    edges.forEach((e) => {
      if (!adj[e.source]) adj[e.source] = [];
      if (!adj[e.target]) adj[e.target] = [];
      adj[e.source].push({ node: e.target, weight: e.weight ?? 1 });
      if (!directed) adj[e.target].push({ node: e.source, weight: e.weight ?? 1 });
    });
    return adj;
  },

  /** BFS — distancias en saltos desde un origen */
  bfs(adj, start) {
    const visited = new Set();
    const dist = {};
    const order = [];
    const q = [start];
    visited.add(start);
    dist[start] = 0;

    while (q.length) {
      const u = q.shift();
      order.push(u);
      for (const { node: v } of adj[u] || []) {
        if (!visited.has(v)) {
          visited.add(v);
          dist[v] = dist[u] + 1;
          q.push(v);
        }
      }
    }
    return { order, dist, visited };
  },

  /** DFS — orden de visita y detección de ciclos simples */
  dfs(adj, start) {
    const visited = new Set();
    const order = [];
    const cycles = [];

    const visit = (u, parent, stack) => {
      visited.add(u);
      order.push(u);
      stack.push(u);
      for (const { node: v } of adj[u] || []) {
        if (!visited.has(v)) visit(v, u, stack);
        else if (v !== parent && stack.includes(v)) {
          cycles.push([...stack.slice(stack.indexOf(v)), v]);
        }
      }
      stack.pop();
    };

    visit(start, null, []);
    return { order, cycles };
  },

  /** Dijkstra — caminos de menor peso acumulado */
  dijkstra(adj, start) {
    const dist = {};
    const prev = {};
    const nodes = Object.keys(adj);
    nodes.forEach((n) => {
      dist[n] = Infinity;
    });
    dist[start] = 0;
    const pq = [{ node: start, d: 0 }];

    while (pq.length) {
      pq.sort((a, b) => a.d - b.d);
      const { node: u, d } = pq.shift();
      if (d > dist[u]) continue;

      for (const { node: v, weight: w } of adj[u] || []) {
        const alt = dist[u] + w;
        if (alt < dist[v]) {
          dist[v] = alt;
          prev[v] = u;
          pq.push({ node: v, d: alt });
        }
      }
    }
    return { dist, prev };
  },

  /** Grado de centralidad (normalizado) */
  degreeCentrality(adj) {
    const nodes = Object.keys(adj);
    const n = nodes.length || 1;
    const scores = {};
    nodes.forEach((id) => {
      scores[id] = (adj[id]?.length || 0) / Math.max(1, n - 1);
    });
    return scores;
  },

  /** Nodos críticos: alto grado + alto peso en aristas incidentes */
  criticalNodes(nodes, edges, reviewsBySubject) {
    const adj = this.buildAdjacency(
      nodes.map((n) => n.id),
      edges
    );
    const centrality = this.degreeCentrality(adj);
    return nodes
      .map((n) => {
        const incident = edges.filter((e) => e.source === n.id || e.target === n.id);
        const avgEdge = incident.length
          ? incident.reduce((s, e) => s + e.weight, 0) / incident.length
          : 0;
        const review = reviewsBySubject[n.id];
        const diff = review ? review.difficulty / 5 : n.data?.difficulty || 0.5;
        const score = centrality[n.id] * 0.35 + avgEdge * 0.35 + diff * 0.3;
        return { ...n, criticalScore: score, centrality: centrality[n.id] };
      })
      .sort((a, b) => b.criticalScore - a.criticalScore);
  },

  /** Componentes conexas (BFS multi-origen) */
  connectedComponents(adj) {
    const visited = new Set();
    const components = [];
    Object.keys(adj).forEach((start) => {
      if (visited.has(start)) return;
      const { visited: comp } = this.bfs(adj, start);
      comp.forEach((n) => visited.add(n));
      components.push([...comp]);
    });
    return components;
  }
};
