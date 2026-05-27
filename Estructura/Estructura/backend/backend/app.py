"""
AcadRoute — Backend Flask
Sirve API de IA (Groq) y opcionalmente el frontend estático.
"""
import os
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, send_from_directory
from flask_cors import CORS

from routes.ai_routes import ai_bp

# Cargar .env desde raíz del proyecto
ROOT = Path(__file__).resolve().parent.parent
load_dotenv(ROOT / ".env")

FRONTEND_DIR = ROOT / "frontend"


def create_app():
    app = Flask(__name__, static_folder=None)
    CORS(app, resources={r"/api/*": {"origins": "*"}})
    app.register_blueprint(ai_bp)

    @app.route("/")
    def index():
        return send_from_directory(FRONTEND_DIR, "index.html")

    @app.route("/<path:path>")
    def static_files(path):
        full = FRONTEND_DIR / path
        if full.is_file():
            return send_from_directory(FRONTEND_DIR, path)
        html = FRONTEND_DIR / f"{path}.html"
        if html.is_file():
            return send_from_directory(FRONTEND_DIR, f"{path}.html")
        return send_from_directory(FRONTEND_DIR, "index.html")

    return app


app = create_app()

if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    debug = os.getenv("FLASK_DEBUG", "1") == "1"
    print(f"AcadRoute API — http://127.0.0.1:{port}")
    print(f"Frontend — http://127.0.0.1:{port}/dashboard.html")
    app.run(host="127.0.0.1", port=port, debug=debug)
