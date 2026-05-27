"""Servicio de asesoría académica vía Groq API."""
import json
import os

from groq import Groq


SYSTEM_PROMPT = """Eres un asesor académico inteligente especializado en estudiantes universitarios de Ingeniería Informática del Colegio Mayor del Cauca (UNIMAYOR), Popayán.

Tu rol:
- Analizar materias seleccionadas, dificultad, pesos del grafo, carga académica, estrés y relaciones críticas.
- Dar recomendaciones prácticas para estudiantes que trabajan, tienen responsabilidades familiares o necesitan administrar mejor su tiempo.

Responde SIEMPRE en español, con estructura clara usando estas secciones (markdown):
## Resumen ejecutivo
## Recomendaciones
## Advertencias
## Observaciones
## Sugerencias de combinación

Sé empático, concreto y basado en los datos proporcionados. Menciona combinaciones pesadas cuando el peso de arista sea >= 0.75."""


def build_user_message(payload: dict) -> str:
    ctx = payload.get("studentContext", {})
    metrics = payload.get("metrics", {})
    subjects = payload.get("subjects", [])
    edges = payload.get("edges", [])

    lines = [
        "Analiza el siguiente semestre planificado:",
        "",
        "### Materias",
    ]
    for s in subjects:
        lines.append(
            f"- {s.get('name')}: dificultad {s.get('difficulty')}/5, semestre pensum {s.get('semester')}"
        )
        if s.get("review"):
            r = s["review"]
            if r.get("recommendations"):
                lines.append(f"  Opinión estudiantes: {r['recommendations'][:200]}")

    lines.extend([
        "",
        "### Métricas calculadas",
        json.dumps(metrics, ensure_ascii=False, indent=2),
        "",
        "### Aristas del grafo (combinaciones)",
        json.dumps(edges, ensure_ascii=False, indent=2),
        "",
        "### Contexto del estudiante",
        f"- Trabaja: {ctx.get('works', 'no')}",
        f"- Carga familiar/personal: {ctx.get('familyLoad', 'baja')}",
        f"- Notas: {ctx.get('notes', '')}",
    ])
    return "\n".join(lines)


def get_recommendation(payload: dict) -> str:
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        return _fallback_recommendation(payload)

    client = Groq(api_key=api_key)
    model = os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile")

    completion = client.chat.completions.create(
        model=model,
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": build_user_message(payload)},
        ],
        temperature=0.6,
        max_tokens=1800,
    )
    return completion.choices[0].message.content or ""


def _fallback_recommendation(payload: dict) -> str:
    """Respuesta local cuando no hay API key (demostración)."""
    metrics = payload.get("metrics", {})
    classification = metrics.get("classification", "equilibrado")
    edges = payload.get("edges", [])
    heavy = [e for e in edges if e.get("weight", 0) >= 0.75]
    ctx = payload.get("studentContext", {})

    lines = [
        "## Resumen ejecutivo",
        f"Tu semestre se clasifica como **{classification}** con índice de carga {metrics.get('loadIndex', '—')}.",
        "*(Modo demostración: configura GROQ_API_KEY para respuestas generadas por IA.)*",
        "",
        "## Recomendaciones",
        "- Equilibra materias teóricas y prácticas en la misma jornada.",
        "- Reserva bloques fijos de estudio para materias con mayor dificultad promedio.",
    ]
    if ctx.get("works") in ("medio", "full"):
        lines.append("- Si trabajas, tu semestre parece muy pesado: prioriza máximo 3 materias exigentes.")

    lines.extend(["", "## Advertencias"])
    if heavy:
        for e in heavy[:4]:
            lines.append(
                f"- La combinación **{e.get('a')} + {e.get('b')}** (peso {e.get('weight')}) suele requerir mucho tiempo."
            )
    else:
        lines.append("- No se detectaron pares críticos en los datos enviados.")

    lines.extend([
        "",
        "## Observaciones",
        f"- Horas estimadas semanales: {metrics.get('totalHours', '—')} h",
        f"- Riesgo académico: {metrics.get('academicRisk', '—')}",
        f"- Compatibilidad entre materias: {metrics.get('compatibility', '—')}",
        "",
        "## Sugerencias de combinación",
        "- Considera una materia humanística (ej. Cátedra de la Paz) para aliviar semestres con física y cálculo.",
        "- Evita llevar Física, Cálculo y Análisis Numérico en el mismo periodo si tienes alta carga familiar.",
    ])
    return "\n".join(lines)
