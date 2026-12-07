"""Avisos a Make por webhook, con el formato que pidió el escenario de Make.

1. Seguimiento: al crear una cotización (POST /api/cotizaciones), si el cliente
   autorizó el tratamiento de datos (Ley 1581). Make envía hasta 2 mensajes.
2. ROAS: estado de cada campaña, con `python make_webhooks.py roas`.

Reglas de Make: esperar HTTP 200; si falla, reintentar 1 vez y registrar el
error, sin bloquear la API. Por eso cada aviso corre en un hilo aparte y
cualquier error queda en el registro, nunca en la respuesta al usuario.

Las URL van solo en backend/.env (MAKE_WEBHOOK_SEGUIMIENTO_URL y
MAKE_WEBHOOK_ROAS_URL). Sin URL, el aviso no se envía. El registro guarda el
resultado, nunca la URL.
"""

import json
import os
import sqlite3
import threading
import time
import urllib.request
from contextlib import closing
from datetime import datetime, timezone
from pathlib import Path

import config  # noqa: F401  (carga backend/.env)
from config import BACKEND_DIR
from db import get_connection

# Semáforo del panel de campañas de Marketing (docs/evidencias/panel-campanas-v2.xlsx,
# hoja Parametros). Los umbrales con un decimal son los que acordó Make.
UMBRAL_ROAS = {"Particular": 12.4, "Taller": 6.2}
ROAS_EQUILIBRIO = 3.09
# Con menos inversión que el costo máximo por venta, el ROAS no dice nada todavía.
COSTO_MAXIMO_VENTA = {"Particular": 50056, "Taller": 102000}

TIMEOUT_S = 10
INTENTOS = 2  # el envío y 1 reintento


def _registro() -> Path:
    ruta = Path(os.environ.get("MAKE_LOG", "data/logs/make.jsonl"))
    return ruta if ruta.is_absolute() else BACKEND_DIR / ruta


def _anotar(**datos) -> None:
    try:
        ruta = _registro()
        ruta.parent.mkdir(parents=True, exist_ok=True)
        datos = {"fecha": datetime.now(timezone.utc).isoformat(timespec="seconds"), **datos}
        with ruta.open("a", encoding="utf-8") as f:
            f.write(json.dumps(datos, ensure_ascii=False) + "\n")
    except OSError:
        pass  # el registro nunca debe tumbar la API


def enviar(variable_url: str, evento: str, payload: dict) -> bool:
    """POST JSON a la URL de `variable_url`; True si Make respondió 200."""
    url = os.environ.get(variable_url, "").strip()
    if not url:
        _anotar(evento=evento, resultado="sin_url", detalle=f"falta {variable_url} en .env")
        return False
    cuerpo = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    error = None
    for intento in range(1, INTENTOS + 1):
        try:
            req = urllib.request.Request(url, cuerpo, {"Content-Type": "application/json"}, method="POST")
            with urllib.request.urlopen(req, timeout=TIMEOUT_S) as r:
                if r.status == 200:
                    _anotar(evento=evento, resultado="ok", intento=intento, id=_id(payload))
                    return True
                error = f"HTTP {r.status}"
        except Exception as e:  # HTTPError, tiempo agotado, sin red...
            error = f"{type(e).__name__} {getattr(e, 'code', '') or ''}".strip()
        if intento < INTENTOS:
            time.sleep(1)
    _anotar(evento=evento, resultado="error", detalle=error, id=_id(payload))
    return False


def _id(payload: dict):
    return payload.get("cotizacion_id") or payload.get("codigo")


def _en_segundo_plano(fn, *args) -> None:
    threading.Thread(target=fn, args=args, daemon=True).start()


# ---------- 1. Seguimiento de cotización ----------

def _si(valor) -> bool:
    return str(valor or "").strip().lower() in {"sí", "si"}


def payload_seguimiento(conn: sqlite3.Connection, cotizacion_id: str) -> dict | None:
    """Datos para Make, o None si el cliente no autorizó el tratamiento de datos."""
    cols = {r["name"] for r in conn.execute("PRAGMA table_info(clientes)")}
    correo = "c.correo" if "correo" in cols else "NULL"  # la columna aún no existe en schema.sql
    fila = conn.execute(
        f"""SELECT q.cotizacion_id, q.cliente_id, COALESCE(NULLIF(TRIM(c.contacto), ''), c.nombre) AS contacto,
                   p.producto, c.autoriza_tratamiento_datos AS autoriza, {correo} AS correo
            FROM cotizaciones q
            JOIN clientes c ON c.cliente_id = q.cliente_id
            JOIN productos p ON p.sku = q.sku
            WHERE q.cotizacion_id = ?""",
        (cotizacion_id,),
    ).fetchone()
    # Ley 1581: sin autorización no se le pasan datos del cliente a Make.
    if fila is None or not _si(fila["autoriza"]):
        return None
    return {
        "cotizacion_id": fila["cotizacion_id"],
        "cliente_id": fila["cliente_id"],
        "contacto": fila["contacto"],
        "producto": fila["producto"],
        "autoriza_seguimiento": "Sí",
        "correo_destino": fila["correo"],
        "codigo_campana": None,  # cotizaciones no guarda el código ?c= (está en solicitudes)
    }


def _seguimiento(cotizacion_id: str) -> None:
    try:
        with closing(get_connection()) as conn:
            payload = payload_seguimiento(conn, cotizacion_id)
    except Exception as e:
        _anotar(evento="seguimiento", resultado="error", detalle=type(e).__name__, id=cotizacion_id)
        return
    if payload is None:
        _anotar(evento="seguimiento", resultado="omitido", detalle="sin autorización de datos", id=cotizacion_id)
        return
    if not payload["correo_destino"]:
        _anotar(evento="seguimiento", resultado="aviso", detalle="cliente sin correo", id=cotizacion_id)
    enviar("MAKE_WEBHOOK_SEGUIMIENTO_URL", "seguimiento", payload)


# ---------- 2. Alerta de ROAS ----------

# Cifras finales de Marketing en la tabla campanas_enlaces (data/campanas_enlaces.csv):
# código de campaña (?c=), segmento e inversión, que en CMP-03 a CMP-05 es el costo
# estimado en horas del equipo. campanas conserva los datos originales del caso y
# aporta las ventas e ingresos atribuidos.
SQL_CAMPANAS = """
    SELECT e.codigo_campana, e.campana_id, e.nombre, e.segmento, e.inversion_cop,
           c.ventas_con_origen, c.valor_ventas_con_origen_cop  -- NULL: aún sin resultados (CMP-06)
    FROM campanas_enlaces e LEFT JOIN campanas c ON c.campana_id = e.campana_id
    ORDER BY e.campana_id"""


def campanas_para_roas(conn: sqlite3.Connection) -> list[dict]:
    try:
        return [dict(r) for r in conn.execute(SQL_CAMPANAS)]
    except sqlite3.OperationalError:  # base sin campanas_enlaces (servidor sin actualizar)
        return [dict(r) for r in conn.execute("SELECT * FROM campanas ORDER BY campana_id")]


def _segmento(campana: dict) -> str:
    # "Ambos" o sin dato: umbral de "particular y sin segmentar", como en el panel de Marketing.
    return "Taller" if str(campana.get("segmento") or "").lower().startswith("taller") else "Particular"


def payload_roas(campana: dict) -> dict:
    segmento = _segmento(campana)
    inversion = int(campana.get("inversion_cop") or 0)
    sin_resultados = campana.get("valor_ventas_con_origen_cop") in (None, "")
    ingresos = 0 if sin_resultados else int(campana["valor_ventas_con_origen_cop"])
    umbral = UMBRAL_ROAS[segmento]
    roas = round(ingresos / inversion, 2) if inversion > 0 else None
    # Sin resultados todavía (campaña recién lanzada), sin inversión o con menos
    # inversión que el costo máximo por venta: el ROAS aún no dice nada.
    if sin_resultados or roas is None or inversion < COSTO_MAXIMO_VENTA[segmento]:
        estado = "sin_datos"
    elif roas >= umbral:
        estado = "verde"
    elif roas >= ROAS_EQUILIBRIO:
        estado = "amarillo"
    else:
        estado = "rojo"
    # Sin cliente_id: esa URL de Make también recibe las bajas (SALIR) y las distingue por ese campo.
    return {
        "codigo": campana.get("codigo_campana") or campana["campana_id"],
        "nombre": campana["nombre"],
        "segmento": segmento,
        "inversion": inversion,
        "ventas": int(campana.get("ventas_con_origen") or 0),
        "ingresos": ingresos,
        "roas": roas if roas is not None else 0,
        "roas_umbral": umbral,
        "estado": estado,
    }


def enviar_roas_de_todas() -> list[dict]:
    """Envía el estado de ROAS de cada campaña. Las campañas se cargan de CSV y la API
    no las edita, así que este envío se lanza a mano cuando Marketing actualiza las cifras."""
    with closing(get_connection()) as conn:
        campanas = campanas_para_roas(conn)
    resultados = []
    for c in campanas:
        p = payload_roas(c)
        resultados.append({**p, "enviado": enviar("MAKE_WEBHOOK_ROAS_URL", "roas", p)})
    return resultados


# ---------- Enganche con crud.py ----------

def despues_de_escribir(tabla: str, antes: dict | None, despues: dict | None) -> None:
    """crud.py lo llama tras guardar. Nunca lanza errores ni espera a Make."""
    try:
        if tabla == "cotizaciones" and antes is None and despues:
            _en_segundo_plano(_seguimiento, despues["cotizacion_id"])
    except Exception as e:
        _anotar(evento=tabla, resultado="error", detalle=type(e).__name__)


if __name__ == "__main__":
    # Desde backend/:  .venv\Scripts\python make_webhooks.py roas
    import sys

    if sys.argv[1:] != ["roas"]:
        sys.exit("Uso: python make_webhooks.py roas")
    for r in enviar_roas_de_todas():
        print(f"{r['codigo']:9} {r['estado']:10} ROAS {r['roas']:<6} {'enviado' if r['enviado'] else 'NO enviado (ver data/logs/make.jsonl)'}")
