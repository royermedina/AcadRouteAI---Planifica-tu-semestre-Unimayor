/**
 * Persistencia en LocalStorage — evaluaciones y preferencias.
 */
const StorageKeys = {
  REVIEWS: 'acadroute_reviews',
  PAIR_FEEDBACK: 'acadroute_pair_feedback',
  THEME: 'acadroute_theme',
  SEED_DONE: 'acadroute_seed_applied',
  LAST_SEMESTER: 'acadroute_last_semester_selection'
};

const Storage = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  getReviews() {
    return this.get(StorageKeys.REVIEWS, []);
  },

  saveReview(review) {
    const list = this.getReviews();
    const idx = list.findIndex((r) => r.subjectId === review.subjectId);
    const entry = {
      ...review,
      id: review.id || `rev-${review.subjectId}-${Date.now()}`,
      updatedAt: new Date().toISOString()
    };
    if (idx >= 0) list[idx] = entry;
    else list.push(entry);
    this.set(StorageKeys.REVIEWS, list);
    return entry;
  },

  getReviewBySubject(subjectId) {
    return this.getReviews().find((r) => r.subjectId === subjectId);
  },

  getPairFeedback() {
    return this.get(StorageKeys.PAIR_FEEDBACK, []);
  },

  savePairFeedback(a, b, intensity, comment = '') {
    const list = this.getPairFeedback();
    const key = [a, b].sort().join('|');
    const entry = {
      key,
      a: [a, b].sort()[0],
      b: [a, b].sort()[1],
      intensity: Math.min(1, Math.max(0, intensity)),
      comment,
      updatedAt: new Date().toISOString()
    };
    const idx = list.findIndex((p) => p.key === key);
    if (idx >= 0) list[idx] = entry;
    else list.push(entry);
    this.set(StorageKeys.PAIR_FEEDBACK, list);
    return entry;
  },

  applySeedIfNeeded() {
    if (this.get(StorageKeys.SEED_DONE)) return;
    if (typeof SEED_REVIEWS !== 'undefined') {
      SEED_REVIEWS.forEach((r) => this.saveReview(r));
    }
    if (typeof SEED_PAIR_MENTIONS !== 'undefined') {
      SEED_PAIR_MENTIONS.forEach((p) =>
        this.savePairFeedback(p.a, p.b, p.intensity, p.mention)
      );
    }
    this.set(StorageKeys.SEED_DONE, true);
  },

  getTheme() {
    return this.get(StorageKeys.THEME, 'light');
  },

  setTheme(theme) {
    this.set(StorageKeys.THEME, theme);
    document.documentElement.setAttribute('data-theme', theme);
  },

  initTheme() {
    const t = this.getTheme();
    document.documentElement.setAttribute('data-theme', t);
  }
};
