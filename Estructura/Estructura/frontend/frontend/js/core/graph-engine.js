/**
 * Motor de grafo académico: nodos, aristas, pesos dinámicos.
 */
const GraphEngine = {
  subjectMap() {
    const map = {};
    CURRICULUM.subjects.forEach((s) => {
      map[s.id] = s;
    });
    return map;
  },

  /** Dificultad calculada automáticamente (1–5) desde evaluaciones */
  computeAutoDifficulty(review) {
    if (!review) return null;
    const weights = {
      difficulty: 0.25,
      tasks: 0.1,
      projects: 0.15,
      weeklyHours: 0.2,
      stress: 0.15,
      teacherDemand: 0.15
    };
    const hoursNorm = Math.min(5, (review.weeklyHours || 5) / 3);
    const raw =
      (review.difficulty || 3) * weights.difficulty +
      (review.tasks || 3) * weights.tasks +
      (review.projects || 3) * weights.projects +
      hoursNorm * weights.weeklyHours +
      (review.stress || 3) * weights.stress +
      (review.teacherDemand || 3) * weights.teacherDemand;
    return Math.round(raw * 10) / 10;
  },

  getSubjectDifficulty(subjectId) {
    const review = Storage.getReviewBySubject(subjectId);
    const auto = this.computeAutoDifficulty(review);
    if (auto != null) return auto;
    const sub = this.subjectMap()[subjectId];
    if (!sub) return 3;
    return Math.round(
      (sub.mathLoad * 2.5 + sub.projectLoad * 2 + (1 - sub.theoryRatio) * 0.5 + 0.5) * 10
    ) / 10;
  },

  /** Similitud temática entre dos materias (0–1) */
  thematicSimilarity(a, b) {
    const sa = this.subjectMap()[a];
    const sb = this.subjectMap()[b];
    if (!sa || !sb) return 0;
    const tagOverlap =
      sa.tags.filter((t) => sb.tags.includes(t)).length /
      Math.max(1, new Set([...sa.tags, ...sb.tags]).size);
    const areaMatch = sa.area === sb.area ? 0.35 : 0;
    const mathMatch = 1 - Math.abs(sa.mathLoad - sb.mathLoad);
    return Math.min(1, tagOverlap * 0.5 + areaMatch + mathMatch * 0.15);
  },

  /** Peso de arista entre dos materias seleccionadas */
  edgeWeight(idA, idB, reviews) {
    const key = [idA, idB].sort().join('|');
    const pairFb = Storage.getPairFeedback().find((p) => p.key === key);
    const base = CURRICULUM.heavyCombinations.find(
      (c) =>
        (c.pair[0] === idA && c.pair[1] === idB) ||
        (c.pair[0] === idB && c.pair[1] === idA)
    );
    let w = base ? base.baseWeight : 0.35;

    const sim = this.thematicSimilarity(idA, idB);
    const sa = this.subjectMap()[idA];
    const sb = this.subjectMap()[idB];
    const mathLoad = ((sa?.mathLoad || 0) + (sb?.mathLoad || 0)) / 2;
    const projLoad = ((sa?.projectLoad || 0) + (sb?.projectLoad || 0)) / 2;
    const ra = reviews[idA];
    const rb = reviews[idB];
    const diffFactor =
      ((ra ? ra.difficulty : 3) + (rb ? rb.difficulty : 3)) / 10;

    w += sim * 0.15 + mathLoad * 0.2 + projLoad * 0.15 + diffFactor * 0.2;

    if (pairFb) w = w * 0.6 + pairFb.intensity * 0.4;

    const mentions = Storage.getPairFeedback().filter(
      (p) => p.key === key && p.comment
    );
    if (mentions.length) w += 0.05;

    return Math.min(1, Math.round(w * 100) / 100);
  },

  buildSemesterGraph(selectedIds) {
    const reviews = {};
    Storage.getReviews().forEach((r) => {
      reviews[r.subjectId] = r;
    });

    const nodes = selectedIds.map((id) => {
      const sub = this.subjectMap()[id];
      const diff = this.getSubjectDifficulty(id);
      const review = reviews[id];
      const hours = review?.weeklyHours ?? Math.round(5 + (sub?.projectLoad || 0.5) * 8);
      return {
        id,
        label: sub?.name || id,
        difficulty: diff,
        hours,
        area: sub?.area,
        semester: sub?.semester,
        credits: sub?.credits,
        review
      };
    });

    const edges = [];
    for (let i = 0; i < selectedIds.length; i++) {
      for (let j = i + 1; j < selectedIds.length; j++) {
        const a = selectedIds[i];
        const b = selectedIds[j];
        const weight = this.edgeWeight(a, b, reviews);
        if (weight >= 0.3) {
          const base = CURRICULUM.heavyCombinations.find(
            (c) =>
              (c.pair[0] === a && c.pair[1] === b) ||
              (c.pair[0] === b && c.pair[1] === a)
          );
          edges.push({
            source: a,
            target: b,
            weight,
            reason: base?.reason || 'Interacción académica estimada'
          });
        }
      }
    }

    return { nodes, edges, reviews };
  },

  /** Penalización por tríos críticos presentes en la selección */
  applyTriplePenalties(selectedIds) {
    const penalties = [];
    let totalPenalty = 0;
    CURRICULUM.criticalTriples.forEach((triple) => {
      const present = triple.subjects.filter((s) => selectedIds.includes(s));
      if (present.length === triple.subjects.length) {
        penalties.push({ ...triple, matched: present });
        totalPenalty += triple.penalty;
      }
    });
    return { penalties, totalPenalty };
  },

  analyzeSemester(selectedIds) {
    const { nodes, edges } = this.buildSemesterGraph(selectedIds);
    const adj = GraphAlgorithms.buildAdjacency(
      nodes.map((n) => n.id),
      edges
    );

    const avgDiff =
      nodes.reduce((s, n) => s + n.difficulty, 0) / Math.max(1, nodes.length);
    const totalHours = nodes.reduce((s, n) => s + n.hours, 0);
    const heavyEdges = edges.filter((e) => e.weight >= 0.75);
    const { totalPenalty, penalties } = this.applyTriplePenalties(selectedIds);

    let loadIndex = avgDiff / 5 + totalHours / 60 + heavyEdges.length * 0.08 + totalPenalty;
    loadIndex = Math.min(1.5, loadIndex);

    let classification = 'ligero';
    if (loadIndex >= 1.15) classification = 'critico';
    else if (loadIndex >= 0.95) classification = 'pesado';
    else if (loadIndex >= 0.72) classification = 'equilibrado';

    const start = nodes[0]?.id;
    const bfs = start ? GraphAlgorithms.bfs(adj, start) : { dist: {}, order: [] };
    const dfs = start ? GraphAlgorithms.dfs(adj, start) : { order: [] };
    const dijkstra = start ? GraphAlgorithms.dijkstra(adj, start) : { dist: {} };
    const critical = GraphAlgorithms.criticalNodes(nodes, edges, Storage.getReviews().reduce((m, r) => {
      m[r.subjectId] = r;
      return m;
    }, {}));

    const stressEst =
      nodes.reduce((s, n) => s + (n.review?.stress || n.difficulty), 0) /
      Math.max(1, nodes.length);

    const compatibility =
      heavyEdges.length === 0
        ? 0.9
        : Math.max(0.2, 1 - heavyEdges.reduce((s, e) => s + e.weight, 0) / heavyEdges.length);

    return {
      nodes,
      edges,
      metrics: {
        avgDifficulty: Math.round(avgDiff * 10) / 10,
        totalHours,
        loadIndex: Math.round(loadIndex * 100) / 100,
        classification,
        heavyPairCount: heavyEdges.length,
        stressEstimate: Math.round(stressEst * 10) / 10,
        compatibility: Math.round(compatibility * 100) / 100,
        academicRisk:
          classification === 'critico'
            ? 'alto'
            : classification === 'pesado'
              ? 'medio-alto'
              : classification === 'equilibrado'
                ? 'medio'
                : 'bajo',
        triplePenalties: penalties
      },
      algorithms: { bfs, dfs, dijkstra, critical: critical.slice(0, 5) },
      heavyEdges
    };
  },

  difficultyColor(diff) {
    if (diff <= 2.5) return '#22c55e';
    if (diff <= 3.5) return '#eab308';
    return '#ef4444';
  }
};
