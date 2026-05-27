from flask import Blueprint, jsonify, request

from services.groq_service import get_recommendation

ai_bp = Blueprint("ai", __name__)


@ai_bp.route("/api/ai/recommend", methods=["POST"])
def recommend():
    payload = request.get_json(silent=True)
    if not payload:
        return jsonify({"error": "Cuerpo JSON requerido"}), 400

    if not payload.get("subjects"):
        return jsonify({"error": "Se requiere al menos una materia"}), 400

    try:
        text = get_recommendation(payload)
        return jsonify({
            "recommendation": text,
            "source": "groq" if __import__("os").getenv("GROQ_API_KEY") else "fallback"
        })
    except Exception as exc:
        return jsonify({"error": f"Error al consultar IA: {exc}"}), 500


@ai_bp.route("/api/health", methods=["GET"])
def health():
    import os
    return jsonify({
        "status": "ok",
        "groq_configured": bool(os.getenv("GROQ_API_KEY"))
    })
