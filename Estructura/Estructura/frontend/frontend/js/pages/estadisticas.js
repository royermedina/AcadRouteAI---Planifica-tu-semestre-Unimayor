document.addEventListener('DOMContentLoaded', () => {
  const top = Analytics.topDifficult();
  ChartViews.bar(
    'chart-top',
    top.map((t) => t.name),
    top.map((t) => t.value),
    'Dificultad (1-5)'
  );

  const dist = Analytics.difficultyDistribution();
  ChartViews.doughnut('chart-dist', Object.keys(dist), Object.values(dist));

  const hours = Analytics.hoursBySemester();
  const labels = Object.keys(hours).map((s) => `Sem ${s}`);
  ChartViews.line('chart-hours', labels, Object.values(hours));

  ChartViews.scatter('chart-scatter', Analytics.stressVsProjects());
});
