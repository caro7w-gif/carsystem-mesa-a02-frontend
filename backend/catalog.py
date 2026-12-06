"""Public catalog for the commercial portal (no login).

Joins productos with inventario and returns only customer-facing fields
(catalog, talleres and particulares views): costs, locations and stock
adjustments stay behind /api/inventario.
"""

from contextlib import closing

from fastapi import APIRouter
from pydantic import BaseModel

from db import get_connection

router = APIRouter(prefix="/api/catalogo", tags=["catalogo"])


class CatalogItem(BaseModel):
    sku: str
    producto: str
    categoria: str | None
    precio_cop: int
    marca: str | None
    compatibilidad: str | None
    especificacion: str | None
    garantia_meses: int | None
    stock: int | None  # inventario.stock_fisico (último conteo físico)
    stock_minimo: int | None
    tiempo_reposicion_dias: int | None
    imagen: str | None  # empty/NULL: the portal shows a generic image


@router.get("", response_model=list[CatalogItem], summary="Public product catalog")
def list_catalog():
    with closing(get_connection()) as conn:
        rows = conn.execute(
            """
            SELECT p.sku, p.producto, p.categoria, p.precio_cop, p.marca, p.compatibilidad,
                   p.especificacion, p.garantia_meses,
                   i.stock_fisico AS stock, i.stock_minimo, i.tiempo_reposicion_dias, NULLIF(TRIM(i.imagen), '') AS imagen
            FROM productos p LEFT JOIN inventario i ON i.sku = p.sku
            ORDER BY p.sku
            """
        ).fetchall()
    return [dict(r) for r in rows]
