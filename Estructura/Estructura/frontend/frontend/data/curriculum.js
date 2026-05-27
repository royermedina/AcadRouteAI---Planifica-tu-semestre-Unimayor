/**
 * Pensum Ingeniería Informática — Colegio Mayor del Cauca (PEP 2021)
 * Fuente: Proyecto Educativo del Programa, estructura por semestres y áreas.
 */
const CURRICULUM = {
  program: 'Ingeniería Informática',
  institution: 'Institución Universitaria Colegio Mayor del Cauca — UNIMAYOR',
  durationSemesters: 10,
  areas: [
    'basica_cientifica',
    'ciencias_ingenieria',
    'programacion',
    'software',
    'sistemas_redes',
    'administracion',
    'comunicacion',
    'social_humanistica'
  ],
  subjects: [
    // —— Semestre I ——
    { id: 'mat-gen-1', name: 'Matemáticas Generales', semester: 1, credits: 4, area: 'basica_cientifica', tags: ['matematicas', 'teorica'], mathLoad: 0.9, projectLoad: 0.2, theoryRatio: 0.85 },
    { id: 'fund-prog', name: 'Fundamentos de Programación', semester: 1, credits: 3, area: 'programacion', tags: ['programacion', 'practica'], mathLoad: 0.3, projectLoad: 0.5, theoryRatio: 0.4 },
    { id: 'lab-prog', name: 'Laboratorio de Programación', semester: 1, credits: 2, area: 'programacion', tags: ['programacion', 'practica'], mathLoad: 0.2, projectLoad: 0.7, theoryRatio: 0.2 },
    { id: 'intro-ii', name: 'Introducción a la Ingeniería Informática', semester: 1, credits: 2, area: 'social_humanistica', tags: ['introduccion'], mathLoad: 0.1, projectLoad: 0.3, theoryRatio: 0.6 },
    { id: 'tec-com', name: 'Técnicas de Comunicación', semester: 1, credits: 2, area: 'comunicacion', tags: ['comunicacion'], mathLoad: 0.05, projectLoad: 0.4, theoryRatio: 0.7 },
    { id: 'form-ser', name: 'Formación del Ser', semester: 1, credits: 2, area: 'social_humanistica', tags: ['humanistica'], mathLoad: 0, projectLoad: 0.2, theoryRatio: 0.8 },
    { id: 'eng-beginner', name: 'Inglés — Beginner', semester: 1, credits: 2, area: 'comunicacion', tags: ['idioma'], mathLoad: 0.05, projectLoad: 0.3, theoryRatio: 0.5 },

    // —— Semestre II ——
    { id: 'calc-diff', name: 'Cálculo Diferencial', semester: 2, credits: 4, area: 'basica_cientifica', tags: ['matematicas', 'calculo'], mathLoad: 0.95, projectLoad: 0.2, theoryRatio: 0.8 },
    { id: 'alg-lineal', name: 'Álgebra Lineal', semester: 2, credits: 3, area: 'basica_cientifica', tags: ['matematicas'], mathLoad: 0.9, projectLoad: 0.25, theoryRatio: 0.75 },
    { id: 'fis-mec', name: 'Física Mecánica y Laboratorio', semester: 2, credits: 4, area: 'basica_cientifica', tags: ['fisica', 'laboratorio'], mathLoad: 0.85, projectLoad: 0.4, theoryRatio: 0.55 },
    { id: 'mat-disc', name: 'Matemáticas Discretas', semester: 2, credits: 3, area: 'ciencias_ingenieria', tags: ['matematicas', 'discreta'], mathLoad: 0.8, projectLoad: 0.3, theoryRatio: 0.65 },
    { id: 'poo', name: 'Programación Orientada a Objetos', semester: 2, credits: 3, area: 'programacion', tags: ['programacion'], mathLoad: 0.35, projectLoad: 0.65, theoryRatio: 0.35 },
    { id: 'met-parad', name: 'Métodos y Paradigmas de Programación', semester: 2, credits: 3, area: 'programacion', tags: ['programacion', 'teoria'], mathLoad: 0.4, projectLoad: 0.5, theoryRatio: 0.55 },
    { id: 'eng-pre', name: 'Inglés — Pre-intermediate', semester: 2, credits: 2, area: 'comunicacion', tags: ['idioma'], mathLoad: 0.05, projectLoad: 0.3, theoryRatio: 0.5 },

    // —— Semestre III ——
    { id: 'calc-int', name: 'Cálculo Integral', semester: 3, credits: 4, area: 'basica_cientifica', tags: ['matematicas', 'calculo'], mathLoad: 0.95, projectLoad: 0.2, theoryRatio: 0.8 },
    { id: 'fis-elec', name: 'Física Electromagnética y Laboratorio', semester: 3, credits: 4, area: 'basica_cientifica', tags: ['fisica'], mathLoad: 0.85, projectLoad: 0.45, theoryRatio: 0.5 },
    { id: 'lab-obj', name: 'Laboratorio de Objetos', semester: 3, credits: 2, area: 'programacion', tags: ['programacion', 'practica'], mathLoad: 0.3, projectLoad: 0.75, theoryRatio: 0.25 },
    { id: 'intro-sw', name: 'Introducción a la Ingeniería de Software', semester: 3, credits: 3, area: 'software', tags: ['software'], mathLoad: 0.2, projectLoad: 0.5, theoryRatio: 0.6 },
    { id: 'arq-comp', name: 'Arquitectura de Computadores', semester: 3, credits: 3, area: 'sistemas_redes', tags: ['hardware'], mathLoad: 0.5, projectLoad: 0.45, theoryRatio: 0.55 },
    { id: 'form-ciu', name: 'Formación Ciudadana', semester: 3, credits: 2, area: 'social_humanistica', tags: ['humanistica'], mathLoad: 0, projectLoad: 0.25, theoryRatio: 0.85 },
    { id: 'eng-int', name: 'Inglés — Intermediate', semester: 3, credits: 2, area: 'comunicacion', tags: ['idioma'], mathLoad: 0.05, projectLoad: 0.3, theoryRatio: 0.5 },

    // —— Semestre IV ——
    { id: 'ecu-diff', name: 'Ecuaciones Diferenciales', semester: 4, credits: 3, area: 'basica_cientifica', tags: ['matematicas'], mathLoad: 0.9, projectLoad: 0.25, theoryRatio: 0.8 },
    { id: 'teo-graf', name: 'Teoría de Grafos', semester: 4, credits: 3, area: 'ciencias_ingenieria', tags: ['matematicas', 'grafos'], mathLoad: 0.75, projectLoad: 0.35, theoryRatio: 0.65 },
    { id: 'est-lin', name: 'Estructuras de Datos Lineales', semester: 4, credits: 3, area: 'programacion', tags: ['programacion', 'estructuras'], mathLoad: 0.45, projectLoad: 0.6, theoryRatio: 0.4 },
    { id: 'anal-req', name: 'Análisis de Requerimientos de Software', semester: 4, credits: 3, area: 'software', tags: ['software'], mathLoad: 0.25, projectLoad: 0.55, theoryRatio: 0.5 },
    { id: 'ing-req', name: 'Ingeniería de Requerimientos de Software', semester: 4, credits: 3, area: 'software', tags: ['software'], mathLoad: 0.25, projectLoad: 0.6, theoryRatio: 0.45 },
    { id: 'sis-op', name: 'Sistemas Operativos', semester: 4, credits: 3, area: 'sistemas_redes', tags: ['sistemas'], mathLoad: 0.5, projectLoad: 0.55, theoryRatio: 0.5 },
    { id: 'eng-padv', name: 'Inglés — Pre-advanced', semester: 4, credits: 2, area: 'comunicacion', tags: ['idioma'], mathLoad: 0.05, projectLoad: 0.35, theoryRatio: 0.5 },

    // —— Semestre V ——
    { id: 'est-desc', name: 'Estadística Descriptiva', semester: 5, credits: 3, area: 'ciencias_ingenieria', tags: ['estadistica'], mathLoad: 0.7, projectLoad: 0.35, theoryRatio: 0.6 },
    { id: 'est-nlin', name: 'Estructuras de Datos No Lineales', semester: 5, credits: 3, area: 'programacion', tags: ['programacion', 'estructuras'], mathLoad: 0.5, projectLoad: 0.65, theoryRatio: 0.4 },
    { id: 'bd-lab', name: 'Bases de Datos y Laboratorio', semester: 5, credits: 4, area: 'programacion', tags: ['bases_datos', 'practica'], mathLoad: 0.4, projectLoad: 0.7, theoryRatio: 0.35 },
    { id: 'constr-sw', name: 'Construcción de Software', semester: 5, credits: 3, area: 'software', tags: ['software'], mathLoad: 0.3, projectLoad: 0.75, theoryRatio: 0.35 },
    { id: 'elec-dig', name: 'Electrónica Digital', semester: 5, credits: 3, area: 'sistemas_redes', tags: ['hardware'], mathLoad: 0.55, projectLoad: 0.5, theoryRatio: 0.45 },
    { id: 'red-comp', name: 'Redes de Computadores', semester: 5, credits: 3, area: 'sistemas_redes', tags: ['redes'], mathLoad: 0.45, projectLoad: 0.55, theoryRatio: 0.45 },

    // —— Semestre VI ——
    { id: 'est-inf', name: 'Estadística Inferencial', semester: 6, credits: 3, area: 'ciencias_ingenieria', tags: ['estadistica'], mathLoad: 0.75, projectLoad: 0.4, theoryRatio: 0.6 },
    { id: 'inv-oper', name: 'Investigación de Operaciones', semester: 6, credits: 3, area: 'ciencias_ingenieria', tags: ['matematicas', 'optimizacion'], mathLoad: 0.8, projectLoad: 0.45, theoryRatio: 0.65 },
    { id: 'anal-num', name: 'Análisis Numérico', semester: 6, credits: 3, area: 'ciencias_ingenieria', tags: ['matematicas', 'numerico'], mathLoad: 0.9, projectLoad: 0.5, theoryRatio: 0.6 },
    { id: 'org-bd', name: 'Organización y Administración de Bases de Datos', semester: 6, credits: 3, area: 'programacion', tags: ['bases_datos'], mathLoad: 0.45, projectLoad: 0.6, theoryRatio: 0.45 },
    { id: 'arq-dis-sw', name: 'Arquitectura y Diseño de Software', semester: 6, credits: 3, area: 'software', tags: ['software'], mathLoad: 0.3, projectLoad: 0.7, theoryRatio: 0.4 },

    // —— Semestre VII ——
    { id: 'teo-sist', name: 'Teoría General de Sistemas', semester: 7, credits: 3, area: 'ciencias_ingenieria', tags: ['sistemas'], mathLoad: 0.5, projectLoad: 0.4, theoryRatio: 0.65 },
    { id: 'mod-din', name: 'Modelos Dinámicos', semester: 7, credits: 3, area: 'ciencias_ingenieria', tags: ['matematicas', 'modelacion'], mathLoad: 0.75, projectLoad: 0.5, theoryRatio: 0.6 },
    { id: 'aseg-cal', name: 'Aseguramiento de la Calidad del Software y Pruebas', semester: 7, credits: 3, area: 'software', tags: ['software', 'calidad'], mathLoad: 0.25, projectLoad: 0.65, theoryRatio: 0.45 },
    { id: 'ihc', name: 'Interacción Humano-Computador', semester: 7, credits: 3, area: 'software', tags: ['ux'], mathLoad: 0.2, projectLoad: 0.6, theoryRatio: 0.5 },
    { id: 'red-dist', name: 'Redes de Sistemas Distribuidos', semester: 7, credits: 3, area: 'sistemas_redes', tags: ['redes', 'distribuidos'], mathLoad: 0.5, projectLoad: 0.6, theoryRatio: 0.45 },
    { id: 'adm-gen', name: 'Administración General', semester: 7, credits: 3, area: 'administracion', tags: ['administracion'], mathLoad: 0.15, projectLoad: 0.45, theoryRatio: 0.65 },

    // —— Semestre VIII ——
    { id: 'alg-form', name: 'Algoritmos y Lenguajes Formales', semester: 8, credits: 3, area: 'programacion', tags: ['algoritmos', 'teoria'], mathLoad: 0.7, projectLoad: 0.5, theoryRatio: 0.6 },
    { id: 'log-comp', name: 'Lógica Computacional', semester: 8, credits: 3, area: 'programacion', tags: ['logica'], mathLoad: 0.65, projectLoad: 0.4, theoryRatio: 0.7 },
    { id: 'met-inv', name: 'Metodología de la Investigación', semester: 8, credits: 3, area: 'comunicacion', tags: ['investigacion'], mathLoad: 0.2, projectLoad: 0.55, theoryRatio: 0.6 },
    { id: 'form-proy', name: 'Formulación y Evaluación de Proyectos', semester: 8, credits: 3, area: 'comunicacion', tags: ['proyectos'], mathLoad: 0.25, projectLoad: 0.65, theoryRatio: 0.5 },
    { id: 'merc', name: 'Mercadeo', semester: 8, credits: 3, area: 'administracion', tags: ['administracion'], mathLoad: 0.1, projectLoad: 0.5, theoryRatio: 0.6 },
    { id: 'fond-eco', name: 'Fundamentos de Economía', semester: 8, credits: 3, area: 'administracion', tags: ['economia'], mathLoad: 0.35, projectLoad: 0.35, theoryRatio: 0.7 },

    // —— Semestre IX ——
    { id: 'ia', name: 'Inteligencia Artificial', semester: 9, credits: 3, area: 'programacion', tags: ['ia', 'avanzado'], mathLoad: 0.65, projectLoad: 0.7, theoryRatio: 0.45 },
    { id: 'gest-proy', name: 'Gestión de Proyectos Informáticos', semester: 9, credits: 3, area: 'software', tags: ['gestion'], mathLoad: 0.2, projectLoad: 0.7, theoryRatio: 0.5 },
    { id: 'gest-tec', name: 'Gestión de Tecnología', semester: 9, credits: 3, area: 'administracion', tags: ['tecnologia'], mathLoad: 0.2, projectLoad: 0.55, theoryRatio: 0.55 },
    { id: 'sem-grado', name: 'Seminario de Grado', semester: 9, credits: 4, area: 'comunicacion', tags: ['grado'], mathLoad: 0.3, projectLoad: 0.85, theoryRatio: 0.4 },
    { id: 'catedra-paz', name: 'Cátedra de la Paz', semester: 9, credits: 2, area: 'social_humanistica', tags: ['humanistica'], mathLoad: 0, projectLoad: 0.2, theoryRatio: 0.85 },

    // —— Semestre X ——
    { id: 'etica', name: 'Ética', semester: 10, credits: 2, area: 'social_humanistica', tags: ['humanistica'], mathLoad: 0, projectLoad: 0.25, theoryRatio: 0.8 }
  ],

  /** Prerrequisitos lógicos (aristas dirigidas en el pensum) */
  prerequisites: [
    ['mat-gen-1', 'calc-diff'],
    ['calc-diff', 'calc-int'],
    ['calc-diff', 'alg-lineal'],
    ['calc-int', 'ecu-diff'],
    ['alg-lineal', 'mat-disc'],
    ['mat-disc', 'teo-graf'],
    ['mat-disc', 'est-lin'],
    ['fund-prog', 'poo'],
    ['fund-prog', 'lab-prog'],
    ['poo', 'lab-obj'],
    ['poo', 'met-parad'],
    ['met-parad', 'est-lin'],
    ['est-lin', 'est-nlin'],
    ['est-nlin', 'bd-lab'],
    ['bd-lab', 'org-bd'],
    ['calc-diff', 'fis-mec'],
    ['fis-mec', 'fis-elec'],
    ['calc-int', 'anal-num'],
    ['alg-lineal', 'anal-num'],
    ['est-desc', 'est-inf'],
    ['est-inf', 'inv-oper'],
    ['intro-sw', 'anal-req'],
    ['anal-req', 'constr-sw'],
    ['constr-sw', 'arq-dis-sw'],
    ['arq-dis-sw', 'aseg-cal'],
    ['arq-comp', 'sis-op'],
    ['sis-op', 'red-comp'],
    ['red-comp', 'red-dist'],
    ['teo-graf', 'alg-form'],
    ['est-nlin', 'ia'],
    ['met-inv', 'sem-grado'],
    ['form-proy', 'sem-grado']
  ],

  /** Pares temáticos con carga combinada base (0–1) antes de opiniones estudiantiles */
  heavyCombinations: [
    { pair: ['fis-mec', 'anal-num'], baseWeight: 0.92, reason: 'Alta carga matemática y laboratorios' },
    { pair: ['fis-elec', 'calc-int'], baseWeight: 0.88, reason: 'Física + cálculo avanzado' },
    { pair: ['calc-diff', 'fis-mec'], baseWeight: 0.85, reason: 'Doble demanda analítica' },
    { pair: ['anal-num', 'inv-oper'], baseWeight: 0.9, reason: 'Modelación matemática intensa' },
    { pair: ['fis-mec', 'calc-diff'], baseWeight: 0.87, reason: 'Semestre típico de choque física-matemáticas' },
    { pair: ['est-lin', 'est-nlin'], baseWeight: 0.75, reason: 'Secuencia densa de estructuras' },
    { pair: ['poo', 'met-parad'], baseWeight: 0.72, reason: 'Doble carga de programación' },
    { pair: ['bd-lab', 'constr-sw'], baseWeight: 0.78, reason: 'Proyectos paralelos en software y BD' },
    { pair: ['constr-sw', 'arq-dis-sw'], baseWeight: 0.8, reason: 'Cadena de proyectos de software' },
    { pair: ['red-comp', 'elec-dig'], baseWeight: 0.7, reason: 'Enfoque hardware-redes' },
    { pair: ['ia', 'sem-grado'], baseWeight: 0.82, reason: 'Proyecto de grado + IA' },
    { pair: ['gest-proy', 'sem-grado'], baseWeight: 0.85, reason: 'Gestión + entrega de grado' },
    { pair: ['catedra-paz', 'fis-mec'], baseWeight: 0.25, reason: 'Carga humanística compensa' },
    { pair: ['catedra-paz', 'anal-num'], baseWeight: 0.3, reason: 'Combinación liviana' },
    { pair: ['fund-prog', 'lab-prog'], baseWeight: 0.65, reason: 'Introducción intensa a código' },
    { pair: ['calc-int', 'fis-elec'], baseWeight: 0.9, reason: 'Semestre clásico pesado' },
    { pair: ['anal-num', 'est-inf'], baseWeight: 0.83, reason: 'Estadística + métodos numéricos' },
    { pair: ['aseg-cal', 'ihc'], baseWeight: 0.68, reason: 'Proyectos de interfaz y calidad' },
    { pair: ['alg-form', 'log-comp'], baseWeight: 0.74, reason: 'Teoría computacional densa' }
  ],

  /** Regla especial: trío crítico (+40% carga) */
  criticalTriples: [
    { subjects: ['fis-mec', 'calc-diff', 'anal-num'], penalty: 0.4, label: 'Trío Física + Cálculo + Análisis Numérico' },
    { subjects: ['calc-int', 'fis-elec', 'intro-sw'], penalty: 0.35, label: 'Trío cálculo-física-software III' },
    { subjects: ['bd-lab', 'constr-sw', 'est-nlin'], penalty: 0.32, label: 'Trío programación V semestre' },
    { subjects: ['ia', 'sem-grado', 'gest-proy'], penalty: 0.38, label: 'Trío cierre de carrera' }
  ]
};

if (typeof module !== 'undefined') module.exports = { CURRICULUM };
