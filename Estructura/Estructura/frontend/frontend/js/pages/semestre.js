let selected = new Set();

function renderChips(filterSem = '') {
  const box = document.getElementById('subject-chips');
  const subs = CURRICULUM.subjects.filter(
    (s) => !filterSem || String(s.semester) === filterSem
  );
  box.innerHTML = subs
    .map(
      (s) =>
        `<span class="subject-chip ${selected.has(s.id) ? 'selected' : ''}" data-id="${s.id}">${s.name}</span>`
    )
    .join('');
  box.querySelectorAll('.subject-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const id = chip.dataset.id;
      if (selected.has(id)) selected.delete(id);
      else selected.add(id);
      chip.classList.toggle('selected');
      Storage.set(StorageKeys.LAST_SEMESTER, [...selected]);
    });
  });
}

function renderMetrics(analysis) {
  const m = analysis.metrics;
  const badge = App.classificationLabel(m.classification);
  document.getElementById('metrics-row').innerHTML = `
    <div class="card stat-card"><div class="value">${m.avgDifficulty}</div><div class="label">Dificultad prom.</div></div>
    <div class="card stat-card"><div class="value">${m.totalHours}h</div><div class="label">Horas estudio/sem</div></div>
    <div class="card stat-card"><div class="value"><span class="badge ${badge.class}">${badge.text}</span></div><div class="label">Clasificación</div></div>
    <div class="card stat-card"><div class="value">${m.academicRisk}</div><div class="label">Riesgo académico</div></div>
  `;

  const alerts = [];
  analysis.heavyEdges.forEach((e) => {
    const na = CURRICULUM.subjects.find((s) => s.id === e.source)?.name;
    const nb = CURRICULUM.subjects.find((s) => s.id === e.target)?.name;
    alerts.push(
      `<div class="alert-box alert-danger"><strong>Combinación pesada:</strong> ${na} + ${nb} (peso ${e.weight}) — ${e.reason}</div>`
    );
  });
  m.triplePenalties.forEach((t) => {
    alerts.push(
      `<div class="alert-box alert-warning"><strong>${t.label}</strong> — penalización +${Math.round(t.penalty * 100)}% carga</div>`
    );
  });
  if (m.compatibility < 0.6) {
    alerts.push(
      `<div class="alert-box alert-warning">Compatibilidad baja (${m.compatibility}). Considera redistribuir materias.</div>`
    );
  }
  if (!alerts.length) {
    alerts.push('<div class="alert-box alert-info">No se detectaron alertas críticas en esta selección.</div>');
  }
  document.getElementById('alerts-box').innerHTML = alerts.join('');

  const { bfs, dfs, dijkstra, critical } = analysis.algorithms;
  document.getElementById('algo-output').textContent = JSON.stringify(
    {
      BFS_distancias: bfs.dist,
      DFS_orden: dfs.order?.slice(0, 12),
      Dijkstra_desde_primer_nodo: dijkstra.dist,
      nodos_criticos: critical?.map((c) => ({ id: c.id, label: c.label, score: c.criticalScore?.toFixed(2) }))
    },
    null,
    2
  );
}

function onNodeSelect(data) {
  document.getElementById('side-panel').innerHTML = `
    <h3>${data.label}</h3>
    <p><strong>Dificultad:</strong> ${data.difficulty}/5</p>
    <p><strong>Horas estimadas:</strong> ${data.hours} h/sem</p>
    <p style="font-size:0.85rem;color:var(--text-muted)">Color según nivel de exigencia del nodo.</p>
  `;
}

function runAnalysis() {
  const ids = [...selected];
  if (ids.length < 2) {
    App.toast('Selecciona al menos 2 materias', 'error');
    return;
  }
  const analysis = GraphEngine.analyzeSemester(ids);
  renderMetrics(analysis);
  CytoscapeGraph.mount('cy-container', { nodes: analysis.nodes, edges: analysis.edges }, onNodeSelect);

  sessionStorage.setItem('acadroute_last_analysis', JSON.stringify({
    selectedIds: ids,
    analysis
  }));
}

document.addEventListener('DOMContentLoaded', () => {
  const filter = document.getElementById('filter-semester');
  for (let i = 1; i <= 10; i++) {
    const o = document.createElement('option');
    o.value = String(i);
    o.textContent = `Semestre ${i}`;
    filter.appendChild(o);
  }
  filter.addEventListener('change', () => renderChips(filter.value));

  const saved = Storage.get(StorageKeys.LAST_SEMESTER, []);
  saved.forEach((id) => selected.add(id));

  document.getElementById('preset-heavy').addEventListener('click', () => {
    selected = new Set(['fis-mec', 'calc-diff', 'anal-num', 'poo', 'met-parad']);
    renderChips(filter.value);
    runAnalysis();
  });
  document.getElementById('preset-light').addEventListener('click', () => {
    selected = new Set(['catedra-paz', 'form-ciu', 'intro-ii', 'eng-beginner']);
    renderChips(filter.value);
    runAnalysis();
  });
  document.getElementById('btn-analyze').addEventListener('click', runAnalysis);
  document.getElementById('cy-fit').addEventListener('click', () => CytoscapeGraph.fit());

  renderChips();
  if (selected.size >= 2) runAnalysis();
});
