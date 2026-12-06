"""Cliente de Gemini. La clave sale solo de GEMINI_API_KEY (backend/.env)."""

import os

from google import genai
from google.genai import types

import config  # noqa: F401  (carga backend/.env)

# Gratuito, rápido (~1 s) y 9/10 en la evaluación (docs/evidencias/asistente).
MODELO_POR_DEFECTO = "gemini-3.5-flash-lite"


class GeminiCliente:
    def __init__(self, modelo: str | None = None):
        clave = os.environ.get("GEMINI_API_KEY")
        if not clave:
            raise RuntimeError("Falta GEMINI_API_KEY en backend/.env")
        # La clave se pasa explícita para no tomar por error otra variable (GOOGLE_API_KEY).
        # Tiempo máximo por intento: si Gemini está saturado, el caso pasa al asesor
        # en vez de dejar al usuario esperando minutos.
        timeout_s = float(os.environ.get("GEMINI_TIMEOUT_S", "45"))
        self._cliente = genai.Client(
            api_key=clave,
            http_options=types.HttpOptions(
                timeout=int(timeout_s * 1000), retry_options=types.HttpRetryOptions(attempts=int(os.environ.get("GEMINI_INTENTOS", "2")))
            ),
        )
        self.modelo = modelo or os.environ.get("GEMINI_MODEL") or MODELO_POR_DEFECTO
        self.ultimo_uso: dict | None = None

    def generar(self, instrucciones: str, mensaje: str, esquema: dict) -> str:
        """Devuelve el texto JSON que produce Gemini, ajustado a `esquema`."""
        r = self._cliente.models.generate_content(
            model=self.modelo,
            contents=mensaje,
            config=types.GenerateContentConfig(
                system_instruction=instrucciones,
                response_mime_type="application/json",
                response_json_schema=esquema,
                # Clasificar y redactar 4 oraciones no necesita razonamiento largo:
                # menos espera y menos costo.
                thinking_config=types.ThinkingConfig(thinking_level=types.ThinkingLevel.LOW),
            ),
        )
        u = r.usage_metadata
        self.ultimo_uso = (
            {"tokens_entrada": u.prompt_token_count, "tokens_salida": u.candidates_token_count} if u else None
        )
        return r.text or ""
