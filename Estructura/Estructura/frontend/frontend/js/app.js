/**
 * Utilidades globales de la aplicación AcadRoute UNIMAYOR.
 */
const App = {
  get API_BASE() {
    if (window.location.protocol === 'file:') return 'http://127.0.0.1:5000';
    if (window.location.port === '5000') return '';
    return 'http://127.0.0.1:5000';
  },

  init() {
    Storage.initTheme();
    Storage.applySeedIfNeeded();
    this.bindThemeToggle();
    this.highlightNav();
  },

  bindThemeToggle() {
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = Storage.getTheme() === 'dark' ? 'light' : 'dark';
        Storage.setTheme(next);
        btn.setAttribute('aria-pressed', next === 'dark');
      });
    });
  },

  highlightNav() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach((a) => {
      const href = a.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) {
        a.classList.add('active');
      }
    });
  },

  classificationLabel(c) {
    const map = {
      ligero: { text: 'Semestre ligero', class: 'badge-success' },
      equilibrado: { text: 'Semestre equilibrado', class: 'badge-warning' },
      pesado: { text: 'Semestre pesado', class: 'badge-danger' },
      critico: { text: 'Semestre crítico', class: 'badge-critical' }
    };
    return map[c] || map.equilibrado;
  },

  async fetchAI(payload) {
    const res = await fetch(`${this.API_BASE}/api/ai/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Error en el servicio de IA');
    return data;
  },

  toast(message, type = 'info') {
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.className = `toast toast-${type} show`;
    setTimeout(() => el.classList.remove('show'), 3200);
  },

  formatDate(iso) {
    if (!iso) return '—';
    return new Date(iso).toLocaleDateString('es-CO', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
