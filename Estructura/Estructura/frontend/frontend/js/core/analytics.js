/**
 * Estadísticas agregadas para Chart.js y dashboard.
 */
const Analytics = {
  allReviews() {
    return Storage.getReviews();
  },

  summaryStats() {
    const reviews = this.allReviews();
    const subjects = CURRICULUM.subjects;
    const rated = reviews.length;
    const avgDiff =
      reviews.reduce((s, r) => s + (GraphEngine.computeAutoDifficulty(r) || 0), 0) /
      Math.max(1, rated);

    const byArea = {};
    subjects.forEach((sub) => {
      if (!byArea[sub.area]) byArea[sub.area] = { count: 0, diffSum: 0 };
      byArea[sub.area].count++;
      const rev = reviews.find((r) => r.subjectId === sub.id);
      if (rev) byArea[sub.area].diffSum += GraphEngine.computeAutoDifficulty(rev) || 0;
    });

    return {
      totalSubjects: subjects.length,
      ratedSubjects: rated,
      coveragePct: Math.round((rated / subjects.length) * 100),
      avgDifficulty: Math.round(avgDiff * 10) / 10,
      byArea
    };
  },

  difficultyDistribution() {
    const buckets = { '1-2': 0, '2-3': 0, '3-4': 0, '4-5': 0 };
    this.allReviews().forEach((r) => {
      const d = GraphEngine.computeAutoDifficulty(r) || 3;
      if (d < 2) buckets['1-2']++;
      else if (d < 3) buckets['2-3']++;
      else if (d < 4) buckets['3-4']++;
      else buckets['4-5']++;
    });
    return buckets;
  },

  hoursBySemester() {
    const sem = {};
    for (let i = 1; i <= 10; i++) sem[i] = 0;
    this.allReviews().forEach((r) => {
      const sub = CURRICULUM.subjects.find((s) => s.id === r.subjectId);
      if (sub) sem[sub.semester] += r.weeklyHours || 0;
    });
    return sem;
  },

  topDifficult(n = 8) {
    return this.allReviews()
      .map((r) => ({
        name: CURRICULUM.subjects.find((s) => s.id === r.subjectId)?.name || r.subjectId,
        value: GraphEngine.computeAutoDifficulty(r) || 0
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, n);
  },

  stressVsProjects() {
    return this.allReviews().map((r) => ({
      x: r.projects || 3,
      y: r.stress || 3,
      label: CURRICULUM.subjects.find((s) => s.id === r.subjectId)?.name?.slice(0, 20)
    }));
  }
};
