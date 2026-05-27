function buildPensumPreview() {
  const ids = CURRICULUM.subjects.filter((s) => s.semester <= 4).map((s) => s.id);
  const nodes = ids.map((id) => {
    const sub = CURRICULUM.subjects.find((s) => s.id === id);
    const diff = GraphEngine.getSubjectDifficulty(id);
    return {
      id,
      label: sub.name,
      difficulty: diff,
      hours: 8,
      area: sub.area
    };
  });
  const edges = CURRICULUM.prerequisites
    .filter(([a, b]) => ids.includes(a) && ids.includes(b))
    .map(([source, target]) => ({
      source,
      target,
      weight: 0.45,
      reason: 'Prerrequisito pensum'
    }));
  CURRICULUM.heavyCombinations.forEach((c) => {
    if (ids.includes(c.pair[0]) && ids.includes(c.pair[1])) {
      edges.push({
        source: c.pair[0],
        target: c.pair[1],
        weight: c.baseWeight,
        reason: c.reason
      });
    }
  });
  return { nodes, edges };
}

function loadGraph(mode) {
  let graph;
  if (mode === 'semester') {
    const raw = sessionStorage.getItem('acadroute_last_analysis');
    if (!raw) {
      document.getElementById('grafo-panel').innerHTML =
        '<p class="alert-box alert-warning">Primero analiza un semestre en la sección correspondiente.</p>';
      return;
    }
    const { analysis } = JSON.parse(raw);
    graph = { nodes: analysis.nodes, edges: analysis.edges };
  } else {
    graph = buildPensumPreview();
  }

  CytoscapeGraph.mount('cy-container', graph, (data) => {
    document.getElementById('grafo-panel').innerHTML = `
      <h3>${data.label}</h3>
      <p>Dificultad: <strong>${data.difficulty}</strong></p>
      <p style="font-size:0.85rem;color:var(--text-muted)">Arrastra nodos · scroll para zoom</p>
    `;
  });
  document.getElementById('grafo-panel').innerHTML =
    '<p>Explora el grafo. Las aristas rojas indican alta carga combinada.</p>';
}

document.addEventListener('DOMContentLoaded', () => {
  const mode = document.getElementById('graph-mode');
  mode.addEventListener('change', () => loadGraph(mode.value));
  document.getElementById('cy-fit').addEventListener('click', () => CytoscapeGraph.fit());
  loadGraph('pensum');
});
