/**
 * Evaluaciones y comentarios simulados para demostración del prototipo.
 */
const SEED_REVIEWS = [
  {
    subjectId: 'fis-mec',
    difficulty: 5,
    tasks: 4,
    projects: 4,
    weeklyHours: 12,
    stress: 5,
    teacherDemand: 4,
    theoryPractice: 45,
    comments: 'Requiere mucha práctica en laboratorio. Los parciales son exigentes.',
    tips: 'Forma grupo de estudio desde la semana 2. Repasa cálculo vectorial.',
    recommendations: 'No la combines con más de dos materias de alta carga matemática.'
  },
  {
    subjectId: 'calc-diff',
    difficulty: 4,
    tasks: 5,
    projects: 2,
    weeklyHours: 10,
    stress: 4,
    teacherDemand: 4,
    theoryPractice: 75,
    comments: 'Muchas tareas semanales. La clave es no dejar acumular.',
    tips: 'Usa GeoGebra y resuelve ejercicios diarios aunque sean pocos.',
    recommendations: 'Fundamental para el resto de la carrera; priorízala.'
  },
  {
    subjectId: 'anal-num',
    difficulty: 5,
    tasks: 4,
    projects: 5,
    weeklyHours: 14,
    stress: 5,
    teacherDemand: 5,
    theoryPractice: 55,
    comments: 'Implementaciones en código + teoría. Muy demandante con Física.',
    tips: 'Domina Python/ MATLAB temprano. Pide retroalimentación en proyectos.',
    recommendations: 'Evita matricularla junto a Física Electromagnética si trabajas.'
  },
  {
    subjectId: 'fund-prog',
    difficulty: 3,
    tasks: 4,
    projects: 4,
    weeklyHours: 8,
    stress: 3,
    teacherDemand: 3,
    theoryPractice: 35,
    comments: 'Buen inicio si nunca has programado. El laboratorio marca diferencia.',
    tips: 'Practica fuera de clase. No copies código sin entenderlo.',
    recommendations: 'Ideal primer semestre; no la subestimes por ser "intro".'
  },
  {
    subjectId: 'poo',
    difficulty: 4,
    tasks: 4,
    projects: 5,
    weeklyHours: 10,
    stress: 4,
    teacherDemand: 4,
    theoryPractice: 40,
    comments: 'Proyecto final pesado. UML y patrones aparecen rápido.',
    tips: 'Diseña clases en papel antes de codificar.',
    recommendations: 'Combina bien con Métodos y Paradigmas si organizas tiempos.'
  },
  {
    subjectId: 'est-lin',
    difficulty: 4,
    tasks: 3,
    projects: 4,
    weeklyHours: 9,
    stress: 4,
    teacherDemand: 3,
    theoryPractice: 50,
    comments: 'Punteros y estructuras confunden al inicio.',
    tips: 'Dibuja la memoria. Implementa cada estructura desde cero una vez.',
    recommendations: 'Base para Bases de Datos y Estructuras No Lineales.'
  },
  {
    subjectId: 'bd-lab',
    difficulty: 4,
    tasks: 3,
    projects: 5,
    weeklyHours: 11,
    stress: 4,
    teacherDemand: 4,
    theoryPractice: 30,
    comments: 'SQL + modelado ER + proyecto integrador.',
    tips: 'Normaliza bien desde el diseño. Documenta tu BD.',
    recommendations: 'Muy práctica; equilibra con materias teóricas del mismo semestre.'
  },
  {
    subjectId: 'catedra-paz',
    difficulty: 1,
    tasks: 2,
    projects: 1,
    weeklyHours: 3,
    stress: 1,
    teacherDemand: 2,
    theoryPractice: 90,
    comments: 'Reflexión y ensayos. Alivia la carga del semestre.',
    tips: 'Participa en foros; cumple lecturas cortas.',
    recommendations: 'Excelente para balancear semestres críticos.'
  },
  {
    subjectId: 'ia',
    difficulty: 5,
    tasks: 3,
    projects: 5,
    weeklyHours: 13,
    stress: 4,
    teacherDemand: 4,
    theoryPractice: 50,
    comments: 'Matemáticas + implementación. Proyecto de ML exige tiempo.',
    tips: 'Repasa álgebra lineal y estadística inferencial antes.',
    recommendations: 'No la lleves con Seminario de Grado si trabajas tiempo completo.'
  },
  {
    subjectId: 'sem-grado',
    difficulty: 4,
    tasks: 2,
    projects: 5,
    weeklyHours: 15,
    stress: 5,
    teacherDemand: 4,
    theoryPractice: 40,
    comments: 'Monopoliza tu agenda. Reuniones con director constantes.',
    tips: 'Define alcance del proyecto en el mes 1. Entrega avances quincenales.',
    recommendations: 'Reduce otras materias electivas en el mismo periodo.'
  },
  {
    subjectId: 'red-comp',
    difficulty: 4,
    tasks: 3,
    projects: 4,
    weeklyHours: 10,
    stress: 4,
    teacherDemand: 3,
    theoryPractice: 45,
    comments: 'Simulaciones y configuración de redes. Laboratorio intenso.',
    tips: 'Monta laboratorio en Packet Tracer desde el inicio.',
    recommendations: 'Con Electrónica Digital puede ser un semestre técnico pesado.'
  },
  {
    subjectId: 'intro-sw',
    difficulty: 3,
    tasks: 3,
    projects: 3,
    weeklyHours: 7,
    stress: 3,
    teacherDemand: 3,
    theoryPractice: 60,
    comments: 'Introduce ciclo de vida y documentación de software.',
    tips: 'Lee casos reales de industria. Practica diagramas UML.',
    recommendations: 'Buen puente hacia Análisis de Requerimientos.'
  },
  {
    subjectId: 'mat-gen-1',
    difficulty: 3,
    tasks: 4,
    projects: 1,
    weeklyHours: 8,
    stress: 3,
    teacherDemand: 3,
    theoryPractice: 80,
    comments: 'Repaso y base para cálculo. Depende del docente.',
    tips: 'No pierdas los primeros parciales; ahí se define el ritmo.',
    recommendations: 'Semestre de adaptación; cuida también Inglés y comunicación.'
  },
  {
    subjectId: 'sis-op',
    difficulty: 4,
    tasks: 3,
    projects: 4,
    weeklyHours: 10,
    stress: 4,
    teacherDemand: 4,
    theoryPractice: 55,
    comments: 'Concurrencia y memoria son difíciles. Prácticas en Linux ayudan.',
    tips: 'Haz mapas de procesos e hilos. Practica con C.',
    recommendations: 'Llévala después de Arquitectura de Computadores.'
  },
  {
    subjectId: 'gest-proy',
    difficulty: 3,
    tasks: 3,
    projects: 4,
    weeklyHours: 8,
    stress: 3,
    teacherDemand: 3,
    theoryPractice: 55,
    comments: 'Casos PMBOK. Trabajo en equipo con entregables.',
    tips: 'Usa herramientas como Trello o Notion para el equipo.',
    recommendations: 'Complementa Seminario de Grado, no compitas por el mismo tiempo.'
  }
];

/** Pares con menciones explícitas en reseñas (refuerza peso de aristas) */
const SEED_PAIR_MENTIONS = [
  { a: 'fis-mec', b: 'anal-num', intensity: 0.95, mention: 'Física + Análisis Numérico juntos son muy pesados' },
  { a: 'calc-int', b: 'fis-elec', intensity: 0.9, mention: 'Semestre III clásico difícil' },
  { a: 'poo', b: 'met-parad', intensity: 0.75, mention: 'Doble programación en II semestre' },
  { a: 'bd-lab', b: 'constr-sw', intensity: 0.8, mention: 'Dos proyectos grandes en V semestre' },
  { a: 'ia', b: 'sem-grado', intensity: 0.88, mention: 'No recomendado si trabajas' },
  { a: 'catedra-paz', b: 'fis-mec', intensity: 0.2, mention: 'La paz alivia el semestre' }
];

if (typeof module !== 'undefined') module.exports = { SEED_REVIEWS, SEED_PAIR_MENTIONS };
