function getAnalysisPayload() {
  const raw = sessionStorage.getItem('acadroute_last_analysis');
  if (raw) return JSON.parse(raw);

  const ids = ['fis-mec', 'calc-diff', 'anal-num', 'poo'];
  return {
    selectedIds: ids,
    analysis: GraphEngine.analyzeSemester(ids)
  };
}

async function requestAI(useDemo = false) {
  const out = document.getElementById('ai-output');
  out.innerHTML = '<div class="ai-loading"><span class="spinner"></span> Consultando asesor académico...</div>';

  let payload;
  if (useDemo) {
    const ids = ['fis-elec', 'calc-int', 'intro-sw', 'lab-obj'];
    payload = { selectedIds: ids, analysis: GraphEngine.analyzeSemester(ids) };
  } else {
    payload = getAnalysisPayload();
  }

  const subjects = payload.selectedIds.map((id) => {
    const s = CURRICULUM.subjects.find((x) => x.id === id);
    const rev = Storage.getReviewBySubject(id);
    return {
      id,
      name: s?.name,
      semester: s?.semester,
      difficulty: GraphEngine.getSubjectDifficulty(id),
      review: rev
        ? {
            comments: rev.comments,
            tips: rev.tips,
            recommendations: rev.recommendations
          }
        : null
    };
  });

  const body = {
    subjects,
    metrics: payload.analysis.metrics,
    edges: payload.analysis.edges.map((e) => ({
      a: CURRICULUM.subjects.find((s) => s.id === e.source)?.name,
      b: CURRICULUM.subjects.find((s) => s.id === e.target)?.name,
      weight: e.weight,
      reason: e.reason
    })),
    criticalNodes: payload.analysis.algorithms.critical,
    studentContext: {
      works: document.getElementById('ctx-work').value,
      familyLoad: document.getElementById('ctx-family').value,
      notes: document.getElementById('ctx-notes').value
    }
  };

  try {
    const data = await App.fetchAI(body);
    out.innerHTML = formatAIResponse(data.recommendation);
    App.toast('Recomendaciones generadas', 'success');
  } catch (err) {
    out.innerHTML = `<div class="alert-box alert-danger">${err.message}. Verifica que Flask esté corriendo y la API key en .env</div>`;
    App.toast('Error al conectar con IA', 'error');
  }
}

function formatAIResponse(text) {
  return text
    .split('\n')
    .map((line) => {
      if (line.startsWith('## ')) return `<h4>${line.slice(3)}</h4>`;
      if (line.startsWith('### ')) return `<h4>${line.slice(4)}</h4>`;
      if (line.startsWith('- ')) return `<li>${line.slice(2)}</li>`;
      return line ? `<p>${line}</p>` : '';
    })
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btn-ai').addEventListener('click', () => requestAI(false));
  document.getElementById('btn-demo').addEventListener('click', () => requestAI(true));
});
