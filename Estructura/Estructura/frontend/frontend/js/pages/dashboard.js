document.addEventListener('DOMContentLoaded', () => {
  const stats = Analytics.summaryStats();
  const row = document.getElementById('stats-row');
  row.innerHTML = `
    <div class="card stat-card"><div class="value">${stats.totalSubjects}</div><div class="label">Materias en pensum</div></div>
    <div class="card stat-card"><div class="value">${stats.ratedSubjects}</div><div class="label">Evaluaciones guardadas</div></div>
    <div class="card stat-card"><div class="value">${stats.coveragePct}%</div><div class="label">Cobertura</div></div>
    <div class="card stat-card"><div class="value">${stats.avgDifficulty || '—'}</div><div class="label">Dificultad promedio</div></div>
  `;

  const dist = Analytics.difficultyDistribution();
  ChartViews.bar(
    'chart-dash-dist',
    Object.keys(dist),
    Object.values(dist),
    'Materias'
  );

  const recent = Storage.getReviews().slice(-5).reverse();
  const el = document.getElementById('recent-reviews');
  if (!recent.length) {
    el.innerHTML = '<p style="color: var(--text-muted); font-size: 0.85rem;">Sin evaluaciones aún. Los datos de demostración se cargan automáticamente.</p>';
  } else {
    el.innerHTML = recent
      .map((r) => {
        const name = CURRICULUM.subjects.find((s) => s.id === r.subjectId)?.name || r.subjectId;
        const d = GraphEngine.computeAutoDifficulty(r);
        return `<div class="review-item"><strong>${name}</strong><br><small>Dificultad calc.: ${d}/5 · ${App.formatDate(r.updatedAt)}</small></div>`;
      })
      .join('');
  }
});
