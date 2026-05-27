/**
 * Gráficos Chart.js reutilizables.
 */
const ChartViews = {
  instances: [],

  destroyAll() {
    this.instances.forEach((c) => c.destroy());
    this.instances = [];
  },

  defaults() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      color: isDark ? '#94a3b8' : '#64748b',
      grid: isDark ? 'rgba(148,163,184,0.1)' : 'rgba(100,116,139,0.15)'
    };
  },

  bar(canvasId, labels, values, label = 'Valor') {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    const t = this.defaults();
    const chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label,
            data: values,
            backgroundColor: ['#3b82f6', '#22c55e', '#eab308', '#ef4444', '#8b5cf6', '#06b6d4'],
            borderRadius: 8
          }
        ]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { color: t.color }, grid: { color: t.grid } },
          x: { ticks: { color: t.color, maxRotation: 45 }, grid: { display: false } }
        }
      }
    });
    this.instances.push(chart);
    return chart;
  },

  doughnut(canvasId, labels, values) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    const chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: ['#22c55e', '#84cc16', '#eab308', '#ef4444']
          }
        ]
      },
      options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
    });
    this.instances.push(chart);
    return chart;
  },

  line(canvasId, labels, values) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    const t = this.defaults();
    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Horas semanales (reseñas)',
            data: values,
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59,130,246,0.15)',
            fill: true,
            tension: 0.35
          }
        ]
      },
      options: {
        responsive: true,
        scales: {
          y: { beginAtZero: true, ticks: { color: t.color }, grid: { color: t.grid } },
          x: { ticks: { color: t.color }, grid: { color: t.grid } }
        }
      }
    });
    this.instances.push(chart);
    return chart;
  },

  scatter(canvasId, points) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    const t = this.defaults();
    const chart = new Chart(ctx, {
      type: 'scatter',
      data: {
        datasets: [
          {
            label: 'Estrés vs Proyectos',
            data: points.map((p) => ({ x: p.x, y: p.y })),
            backgroundColor: '#8b5cf6'
          }
        ]
      },
      options: {
        responsive: true,
        scales: {
          x: { title: { display: true, text: 'Proyectos (1-5)' }, ticks: { color: t.color } },
          y: { title: { display: true, text: 'Estrés (1-5)' }, ticks: { color: t.color } }
        }
      }
    });
    this.instances.push(chart);
    return chart;
  }
};
