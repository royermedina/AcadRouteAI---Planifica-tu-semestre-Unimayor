# AcadRoute — Planificación académica inteligente

**Prototipo universitario** para estudiantes de **Ingeniería Informática** del **Colegio Mayor del Cauca (UNIMAYOR)**.

Ayuda a decidir qué materias matricular analizando dificultad, carga académica y combinaciones pesadas mediante **grafos**, **evaluaciones de estudiantes** (LocalStorage) y **recomendaciones con IA (Groq)**.

---

## Características

| Módulo | Descripción |
|--------|-------------|
| Calificar materias | Evaluaciones 1–5, horas, estrés, comentarios → LocalStorage |
| Analizar semestre | Selección de materias, métricas, alertas, grafo Cytoscape.js |
| Visualizador | Pensum (prerrequisitos) o último análisis |
| Estadísticas | Chart.js: distribución, top difíciles, horas por semestre |
| IA | Asesor académico vía Groq API (Flask) |

**Algoritmos:** BFS, DFS, Dijkstra, centralidad de grado, detección de tríos críticos (+40% carga).

**Pensum:** Basado en el PEP Ingeniería Informática 2021 (UNIMAYOR). Puedes añadir el PDF `Plan_Académico_Ingeniería_Informática_2021.pdf` a `/docs` como referencia oficial.

---

## Estructura del proyecto

```
Estructura/
├── frontend/           # HTML, CSS, JS, datos del pensum
│   ├── data/           # curriculum.js, seed-data.js
│   ├── js/core/        # storage, graph-engine, algorithms
│   ├── js/components/  # Cytoscape, Chart.js
│   └── js/pages/       # Lógica por página
├── backend/            # Flask + Groq
│   ├── app.py
│   ├── routes/
│   └── services/
├── .env.example
└── README.md
```

---

## Requisitos

- **Python 3.10+**
- Navegador moderno (Chrome, Edge, Firefox)
- **API Key de Groq** (opcional para modo demo con respuestas locales)

---

## Instalación

### 1. Clonar o abrir el proyecto

```bash
cd Estructura
```

### 2. Entorno virtual Python

```bash
python -m venv venv
venv\Scripts\activate
pip install -r backend/requirements.txt
```

### 3. Configurar Groq

Copia el archivo de ejemplo y agrega tu clave:

```bash
copy .env.example .env
```

Edita `.env`:

```env
GROQ_API_KEY=gsk_tu_clave_aqui
GROQ_MODEL=llama-3.3-70b-versatile
PORT=5000
```

> Sin `GROQ_API_KEY`, la IA responde con un **modo demostración** local (útil para exposición sin internet a Groq).

---

## Ejecución

### Opción recomendada (todo integrado)

Desde la carpeta `backend`:

```bash
cd backend
python app.py
```

Abre en el navegador:

- Landing: http://127.0.0.1:5000/
- Dashboard: http://127.0.0.1:5000/dashboard.html

### Solo frontend (API aparte)

1. Inicia Flask como arriba.
2. Abre `frontend/index.html` con Live Server **o** sirve la carpeta `frontend` con cualquier servidor estático.
3. El JS detecta `file://` y apunta la API a `http://127.0.0.1:5000`.

---

## Flujo de demostración (exposición)

1. **Landing** → Entrar a la plataforma.
2. **Dashboard** → Ver datos precargados (seed).
3. **Calificar materias** → Editar una evaluación y guardar (LocalStorage).
4. **Analizar semestre** → Botón *Preset: Semestre pesado* → Ver grafo y alertas.
5. **Visualizador de grafo** → Cambiar vista pensum / semestre.
6. **Estadísticas** → Gráficos Chart.js.
7. **Recomendaciones IA** → Generar consejos (Groq o fallback).

---

## LocalStorage

| Clave | Contenido |
|-------|-----------|
| `acadroute_reviews` | Evaluaciones por materia |
| `acadroute_pair_feedback` | Opiniones sobre pares de materias |
| `acadroute_theme` | `light` / `dark` |
| `acadroute_last_semester_selection` | Última selección de materias |

Los datos persisten hasta que el usuario limpie el almacenamiento del navegador.

---

## Grafo y pesos de aristas

- **Nodo** = materia (color por dificultad: verde / amarillo / rojo).
- **Arista** = relación entre dos materias del semestre seleccionado.
- **Peso** (0–1) combina:
  - Catálogo de combinaciones pesadas del pensum
  - Similitud temática y carga matemática
  - Evaluaciones de estudiantes
  - Feedback explícito de pares (“Física + Análisis Numérico…”)

Aristas más pesadas → línea más gruesa y color rojo/naranja en Cytoscape.js.

### Regla de tríos críticos

Si matriculas **Física Mecánica + Cálculo Diferencial + Análisis Numérico** juntas, el índice de carga aumenta **40%** (configurable en `curriculum.js` → `criticalTriples`).

---

## API Flask

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/api/health` | GET | Estado del servicio |
| `/api/ai/recommend` | POST | Recomendaciones IA |

Ejemplo de cuerpo (enviado automáticamente por el frontend):

```json
{
  "subjects": [...],
  "metrics": { "classification": "pesado", "totalHours": 42 },
  "edges": [{ "a": "Física...", "b": "Análisis Numérico", "weight": 0.92 }],
  "studentContext": { "works": "medio", "familyLoad": "alta" }
}
```

---

## Tecnologías

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Backend:** Python, Flask
- **Almacenamiento:** LocalStorage
- **Grafos:** Cytoscape.js
- **Gráficos:** Chart.js
- **IA:** Groq API (`llama-3.3-70b-versatile` por defecto)

---

## Notas del prototipo

- No usa Firebase, PostgreSQL ni MongoDB.
- No hay autenticación de usuarios (prototipo local).
- Datos simulados incluidos en el primer acceso (`seed-data.js`).
- Para producción futura: migrar a API + base de datos manteniendo el mismo modelo de grafo.

---

## Créditos

Desarrollado como avance universitario — **Ingeniería Informática**, **Colegio Mayor del Cauca**.

Documento de referencia curricular: *Proyecto Educativo del Programa Ingeniería Informática*, Popayán 2021 (UNIMAYOR).
