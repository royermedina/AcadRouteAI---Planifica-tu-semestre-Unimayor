function bindRange(id, outId, suffix = '') {
  const input = document.getElementById(id);
  const out = document.getElementById(outId);
  input.addEventListener('input', () => {
    out.textContent = input.value + suffix;
    updateAutoDiff();
  });
}

function updateAutoDiff() {
  const draft = getFormData(false);
  const d = GraphEngine.computeAutoDifficulty(draft);
  document.getElementById('auto-diff').textContent =
    d != null ? `Dificultad calculada automáticamente: ${d} / 5` : '';
}

function getFormData(validate = true) {
  const subjectId = document.getElementById('subject-select').value;
  if (validate && !subjectId) return null;
  return {
    subjectId,
    difficulty: +document.getElementById('difficulty').value,
    tasks: +document.getElementById('tasks').value,
    projects: +document.getElementById('projects').value,
    weeklyHours: +document.getElementById('weeklyHours').value,
    stress: +document.getElementById('stress').value,
    teacherDemand: +document.getElementById('teacherDemand').value,
    theoryPractice: +document.getElementById('theoryPractice').value,
    comments: document.getElementById('comments').value.trim(),
    tips: document.getElementById('tips').value.trim(),
    recommendations: document.getElementById('recommendations').value.trim()
  };
}

function loadSubject(id) {
  const r = Storage.getReviewBySubject(id);
  if (!r) return;
  document.getElementById('difficulty').value = r.difficulty;
  document.getElementById('tasks').value = r.tasks;
  document.getElementById('projects').value = r.projects;
  document.getElementById('weeklyHours').value = r.weeklyHours;
  document.getElementById('stress').value = r.stress;
  document.getElementById('teacherDemand').value = r.teacherDemand;
  document.getElementById('theoryPractice').value = r.theoryPractice ?? 50;
  document.getElementById('comments').value = r.comments || '';
  document.getElementById('tips').value = r.tips || '';
  document.getElementById('recommendations').value = r.recommendations || '';
  ['difficulty', 'tasks', 'projects', 'stress', 'teacherDemand'].forEach((f) => {
    document.getElementById(`${f}-val`).textContent =
      f === 'teacherDemand'
        ? document.getElementById('teacherDemand').value
        : document.getElementById(f).value;
  });
  document.getElementById('theory-val').textContent =
    document.getElementById('theoryPractice').value + '%';
  updateAutoDiff();
}

function renderList() {
  const list = document.getElementById('reviews-list');
  const reviews = Storage.getReviews();
  if (!reviews.length) {
    list.innerHTML = '<p style="color: var(--text-muted);">No hay evaluaciones.</p>';
    return;
  }
  list.innerHTML = reviews
    .map((r) => {
      const name = CURRICULUM.subjects.find((s) => s.id === r.subjectId)?.name;
      const d = GraphEngine.computeAutoDifficulty(r);
      return `<div class="review-item">
        <strong>${name}</strong> <span class="badge badge-warning">${d}/5</span>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.35rem;">${r.comments?.slice(0, 120) || 'Sin comentarios'}...</p>
        <button type="button" class="btn btn-ghost btn-sm" data-edit="${r.subjectId}" style="margin-top: 0.5rem;">Editar</button>
      </div>`;
    })
    .join('');
  list.querySelectorAll('[data-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('subject-select').value = btn.dataset.edit;
      loadSubject(btn.dataset.edit);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const sel = document.getElementById('subject-select');
  CURRICULUM.subjects
    .sort((a, b) => a.semester - b.semester || a.name.localeCompare(b.name))
    .forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = `S${s.semester} — ${s.name}`;
      sel.appendChild(opt);
    });

  bindRange('difficulty', 'difficulty-val');
  bindRange('tasks', 'tasks-val');
  bindRange('projects', 'projects-val');
  bindRange('stress', 'stress-val');
  bindRange('teacherDemand', 'teacher-val');
  bindRange('theoryPractice', 'theory-val', '%');

  sel.addEventListener('change', () => loadSubject(sel.value));
  loadSubject(sel.value);

  document.getElementById('review-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const data = getFormData();
    if (!data) return;
    Storage.saveReview(data);
    App.toast('Evaluación guardada en LocalStorage', 'success');
    renderList();
    updateAutoDiff();
  });

  renderList();
});
