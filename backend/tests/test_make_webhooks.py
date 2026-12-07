"""Avisos a Make, contra un receptor HTTP local (nunca contra Make)."""

import json
import os
import sqlite3
import tempfile
import threading
import unittest
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from unittest import mock

import make_webhooks as mk


class Receptor(BaseHTTPRequestHandler):
    recibidos, codigos = [], []

    def do_POST(self):
        Receptor.recibidos.append(json.loads(self.rfile.read(int(self.headers["Content-Length"]))))
        self.send_response(Receptor.codigos.pop(0) if Receptor.codigos else 200)
        self.end_headers()

    def log_message(self, *a):
        pass


class TestMake(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.srv = HTTPServer(("127.0.0.1", 0), Receptor)
        threading.Thread(target=cls.srv.serve_forever, daemon=True).start()
        cls.url = f"http://127.0.0.1:{cls.srv.server_port}/"

    @classmethod
    def tearDownClass(cls):
        cls.srv.shutdown()

    def setUp(self):
        Receptor.recibidos.clear(); Receptor.codigos.clear()
        self.tmp = tempfile.TemporaryDirectory()
        self.log = Path(self.tmp.name) / "make.jsonl"
        env = {"MAKE_LOG": str(self.log), "MAKE_WEBHOOK_ROAS_URL": self.url, "MAKE_WEBHOOK_SEGUIMIENTO_URL": self.url}
        p = mock.patch.dict(os.environ, env)
        p.start(); self.addCleanup(p.stop); self.addCleanup(self.tmp.cleanup)
        mock.patch.object(mk.time, "sleep", lambda s: None).start(); self.addCleanup(mock.patch.stopall)

    def registro(self):
        return [json.loads(l) for l in self.log.read_text(encoding="utf-8").splitlines()]

    # ROAS
    def test_roas_igual_al_ejemplo_de_make(self):
        c = {"campana_id": "IG-CMP01", "nombre": "Frenos", "inversion_cop": 650000,
             "ventas_con_origen": 1, "valor_ventas_con_origen_cop": 59000}
        self.assertEqual(mk.payload_roas(c), {"codigo": "IG-CMP01", "nombre": "Frenos", "segmento": "Particular",
            "inversion": 650000, "ventas": 1, "ingresos": 59000, "roas": 0.09, "roas_umbral": 12.4, "estado": "rojo"})

    def test_semaforo(self):
        base = {"campana_id": "X", "nombre": "x", "inversion_cop": 1_000_000}
        casos = [(13_000_000, None, "verde"), (5_000_000, None, "amarillo"), (1_000_000, None, "rojo"),
                 (7_000_000, "Taller", "verde"), (5_000_000, "Taller", "amarillo")]
        for ingresos, seg, estado in casos:
            self.assertEqual(mk.payload_roas({**base, "valor_ventas_con_origen_cop": ingresos, "segmento": seg})["estado"], estado)
        self.assertEqual(mk.payload_roas({**base, "inversion_cop": 0})["estado"], "sin_datos")
        self.assertEqual(mk.payload_roas({**base, "inversion_cop": 40_000})["estado"], "sin_datos")

    def test_cifras_de_marketing_reemplazan_inversion_y_segmento(self):
        cmp03 = {"campana_id": "CMP-03", "nombre": "Talleres", "inversion_cop": 0,
                 "ventas_con_origen": 4, "valor_ventas_con_origen_cop": 2855000}
        self.assertEqual(mk.payload_roas(cmp03, cifras={})["estado"], "sin_datos")
        p = mk.payload_roas(cmp03, cifras={"CMP-03": {"segmento": "Taller", "inversion_cop": "221360"}})
        self.assertEqual((p["segmento"], p["inversion"], p["roas"], p["roas_umbral"], p["estado"]),
                         ("Taller", 221360, 12.9, 6.2, "verde"))

    def test_archivo_de_marketing_coincide_con_el_panel(self):
        # Estados del panel de campañas v2 de Marketing (hoja Panel, columna Estado ROAS).
        panel = {"CMP-01": "rojo", "CMP-02": "rojo", "CMP-03": "verde", "CMP-04": "rojo", "CMP-05": "rojo"}
        import csv
        with open(mk.BACKEND_DIR / "data" / "campanas.csv", encoding="utf-8-sig") as f:
            estados = {r["campana_id"]: mk.payload_roas(r)["estado"] for r in csv.DictReader(f)}
        self.assertEqual(estados, panel)

    def test_roas_no_lleva_cliente_id(self):
        self.assertNotIn("cliente_id", mk.payload_roas({"campana_id": "X", "nombre": "x"}))

    # Envío
    def test_reintenta_una_vez_y_registra(self):
        Receptor.codigos[:] = [500]
        self.assertTrue(mk.enviar("MAKE_WEBHOOK_ROAS_URL", "roas", {"codigo": "X"}))
        self.assertEqual(len(Receptor.recibidos), 2)
        self.assertEqual(self.registro()[-1]["intento"], 2)

    def test_dos_fallas_quedan_registradas_sin_lanzar(self):
        Receptor.codigos[:] = [500, 503]
        self.assertFalse(mk.enviar("MAKE_WEBHOOK_ROAS_URL", "roas", {"codigo": "X"}))
        self.assertEqual(self.registro()[-1]["resultado"], "error")

    def test_el_registro_no_guarda_la_url(self):
        mk.enviar("MAKE_WEBHOOK_ROAS_URL", "roas", {"codigo": "X"})
        self.assertNotIn("127.0.0.1", self.log.read_text(encoding="utf-8"))

    def test_sin_url_no_envia(self):
        with mock.patch.dict(os.environ, {"MAKE_WEBHOOK_ROAS_URL": ""}):
            self.assertFalse(mk.enviar("MAKE_WEBHOOK_ROAS_URL", "roas", {"codigo": "X"}))
        self.assertEqual(Receptor.recibidos, [])

    # Seguimiento
    def base(self, autoriza, con_correo=False):
        conn = sqlite3.connect(":memory:"); conn.row_factory = sqlite3.Row
        conn.executescript(f"""
            CREATE TABLE clientes (cliente_id TEXT, nombre TEXT, contacto TEXT, autoriza_tratamiento_datos TEXT
                                   {', correo TEXT' if con_correo else ''});
            CREATE TABLE productos (sku TEXT, producto TEXT);
            CREATE TABLE cotizaciones (cotizacion_id TEXT, cliente_id TEXT, sku TEXT);
            INSERT INTO productos VALUES ('FR-1', 'Pastillas de freno');
            INSERT INTO cotizaciones VALUES ('Q900', 'C004', 'FR-1');""")
        conn.execute(f"INSERT INTO clientes VALUES ('C004', 'Taller X', 'Ana', ?{', ?' if con_correo else ''})",
                     (autoriza, "ana@ejemplo.com") if con_correo else (autoriza,))
        return conn

    def test_seguimiento_con_autorizacion(self):
        p = mk.payload_seguimiento(self.base("Sí", con_correo=True), "Q900")
        self.assertEqual(p, {"cotizacion_id": "Q900", "cliente_id": "C004", "contacto": "Ana", "producto": "Pastillas de freno",
                             "autoriza_seguimiento": "Sí", "correo_destino": "ana@ejemplo.com", "codigo_campana": None})

    def test_sin_autorizacion_no_sale_ningun_dato(self):
        self.assertIsNone(mk.payload_seguimiento(self.base("No registrado"), "Q900"))

    def test_funciona_sin_columna_correo(self):
        self.assertIsNone(mk.payload_seguimiento(self.base("Sí"), "Q900")["correo_destino"])

    # Enganche
    def test_campana_solo_avisa_si_cambia_el_estado(self):
        c = {"campana_id": "X", "nombre": "x", "inversion_cop": 650000, "valor_ventas_con_origen_cop": 59000}
        with mock.patch.object(mk, "_en_segundo_plano") as hilo:
            mk.despues_de_escribir("campanas", c, {**c, "nombre": "otro"})
            hilo.assert_not_called()
            mk.despues_de_escribir("campanas", c, {**c, "valor_ventas_con_origen_cop": 9_000_000})
            hilo.assert_called_once()

    def test_otras_tablas_no_avisan(self):
        with mock.patch.object(mk, "_en_segundo_plano") as hilo:
            mk.despues_de_escribir("ventas", None, {"venta_id": "V1"})
            mk.despues_de_escribir("cotizaciones", {"cotizacion_id": "Q1"}, {"cotizacion_id": "Q1"})  # edición
            hilo.assert_not_called()


if __name__ == "__main__":
    unittest.main()
