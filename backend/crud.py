"""CRUD endpoints for every table, and read-only endpoints for every view.

Routes and request/response models are generated from the database schema
(PRAGMA table_info) when the app starts, so they follow schema.sql.
Access is checked against rol_permiso (see permissions.py) and every write
is recorded in the auditoria table.
"""

import inspect
import json
import sqlite3
from contextlib import closing
from dataclasses import dataclass
from typing import Annotated, Any

from fastapi import APIRouter, Body, Depends, HTTPException, Path, Query, Response, status
from pydantic import BaseModel, create_model

from db import get_connection
from make_webhooks import despues_de_escribir
from permissions import TABLE_SECTIONS, VIEW_SECTIONS, require_section
from users import User

# Columns never read or written through these endpoints.
# Passwords are set only with set_password.py.
HIDDEN_COLUMNS = {"usuarios": {"password_hash"}}

_PY_TYPES = {"INTEGER": int, "REAL": float, "TEXT": str}


@dataclass
class Column:
    name: str
    py_type: type
    notnull: bool
    has_default: bool
    pk: int  # position in the primary key, 0 if not part of it


def _quote(name: str) -> str:
    return '"' + name.replace('"', '""') + '"'


def _columns(conn: sqlite3.Connection, name: str) -> list[Column]:
    return [
        Column(r["name"], _PY_TYPES.get(r["type"].upper(), str), bool(r["notnull"]), r["dflt_value"] is not None, r["pk"])
        for r in conn.execute(f"PRAGMA table_info({_quote(name)})")
    ]


def _with_signature(fn, params: list[inspect.Parameter]):
    # FastAPI reads parameters from inspect.signature, which honours __signature__.
    fn.__signature__ = inspect.Signature(params)
    return fn


def _param(name: str, annotation: Any, default: Any = inspect.Parameter.empty) -> inspect.Parameter:
    return inspect.Parameter(name, inspect.Parameter.KEYWORD_ONLY, annotation=annotation, default=default)


def _integrity_error(e: sqlite3.IntegrityError) -> HTTPException:
    msg = str(e)
    code = status.HTTP_409_CONFLICT if "UNIQUE" in msg or "FOREIGN KEY" in msg else status.HTTP_422_UNPROCESSABLE_ENTITY
    return HTTPException(status_code=code, detail=msg)


def _audit(conn, table: str, pk_values: list, accion: str, user: User, before: dict | None, after: dict | None):
    conn.execute(
        "INSERT INTO auditoria (tabla, registro_id, accion, usuario_id, valor_anterior, valor_nuevo) "
        "VALUES (?, ?, ?, ?, ?, ?)",
        (
            table,
            "/".join(str(v) for v in pk_values),
            accion,
            int(user.usuario_id),
            json.dumps(before, ensure_ascii=False) if before is not None else None,
            json.dumps(after, ensure_ascii=False) if after is not None else None,
        ),
    )


def _table_router(conn: sqlite3.Connection, table: str, read_section: str, write_section: str | None) -> APIRouter:
    hidden = HIDDEN_COLUMNS.get(table, set())
    columns = [c for c in _columns(conn, table) if c.name not in hidden]
    pk = sorted((c for c in columns if c.pk), key=lambda c: c.pk)
    auto_pk = len(pk) == 1 and pk[0].py_type is int  # INTEGER PRIMARY KEY: SQLite assigns it

    select_cols = ", ".join(_quote(c.name) for c in columns)
    order_by = ", ".join(_quote(c.name) for c in pk) or "rowid"
    where_pk = " AND ".join(f"{_quote(c.name)} = ?" for c in pk)
    item_path = "/" + "/".join(f"{{{c.name}}}" for c in pk)

    ReadModel = create_model(f"{table}", **{c.name: (c.py_type | None, None) for c in columns})

    def optional_on_create(c: Column) -> bool:
        if c.pk:
            return auto_pk
        return not c.notnull or c.has_default

    CreateModel = create_model(
        f"{table}_create",
        **{c.name: (c.py_type | None, None) if optional_on_create(c) else (c.py_type, ...) for c in columns},
    )
    UpdateModel = create_model(
        f"{table}_update", **{c.name: (c.py_type | None, None) for c in columns if not c.pk}
    )

    def fetch(conn, pk_values: list) -> dict | None:
        row = conn.execute(f"SELECT {select_cols} FROM {_quote(table)} WHERE {where_pk}", pk_values).fetchone()
        return dict(row) if row else None

    router = APIRouter(prefix=f"/api/{table}", tags=[table])
    reader = _param("user", Annotated[User, Depends(require_section(read_section))])
    pk_params = [_param(c.name, Annotated[c.py_type, Path()]) for c in pk]

    def list_rows(user, limit, offset):
        with closing(get_connection()) as conn:
            rows = conn.execute(
                f"SELECT {select_cols} FROM {_quote(table)} ORDER BY {order_by} LIMIT ? OFFSET ?", (limit, offset)
            ).fetchall()
        return [dict(r) for r in rows]

    router.add_api_route(
        "", _with_signature(list_rows, [
            reader,
            _param("limit", Annotated[int, Query(ge=1, le=1000)], 100),
            _param("offset", Annotated[int, Query(ge=0)], 0),
        ]),
        methods=["GET"], response_model=list[ReadModel], summary=f"List {table}",
    )

    def get_row(user, **pk_kwargs):
        with closing(get_connection()) as conn:
            row = fetch(conn, [pk_kwargs[c.name] for c in pk])
        if row is None:
            raise HTTPException(status_code=404, detail="Not found")
        return row

    router.add_api_route(
        item_path, _with_signature(get_row, [reader, *pk_params]),
        methods=["GET"], response_model=ReadModel, summary=f"Get one {table} row",
    )

    if write_section is None:
        return router

    writer = _param("user", Annotated[User, Depends(require_section(write_section, write=True))])

    def create_row(user, data):
        values = data.model_dump(exclude_unset=True)
        if values:
            names = ", ".join(_quote(k) for k in values)
            sql = f"INSERT INTO {_quote(table)} ({names}) VALUES ({', '.join('?' for _ in values)})"
        else:
            sql = f"INSERT INTO {_quote(table)} DEFAULT VALUES"
        try:
            with closing(get_connection()) as conn, conn:
                cur = conn.execute(sql, list(values.values()))
                pk_values = [cur.lastrowid] if auto_pk else [values[c.name] for c in pk]
                after = fetch(conn, pk_values)
                _audit(conn, table, pk_values, "INSERT", user, None, after)
        except sqlite3.IntegrityError as e:
            raise _integrity_error(e) from e
        despues_de_escribir(table, None, after)  # avisos a Make, en segundo plano
        return after

    router.add_api_route(
        "", _with_signature(create_row, [writer, _param("data", Annotated[CreateModel, Body()])]),
        methods=["POST"], response_model=ReadModel, status_code=201, summary=f"Create {table} row",
    )

    def update_row(user, data, **pk_kwargs):
        values = data.model_dump(exclude_unset=True)
        if not values:
            raise HTTPException(status_code=400, detail="No fields to update")
        pk_values = [pk_kwargs[c.name] for c in pk]
        assignments = ", ".join(f"{_quote(k)} = ?" for k in values)
        try:
            with closing(get_connection()) as conn, conn:
                before = fetch(conn, pk_values)
                if before is None:
                    raise HTTPException(status_code=404, detail="Not found")
                conn.execute(f"UPDATE {_quote(table)} SET {assignments} WHERE {where_pk}", [*values.values(), *pk_values])
                after = fetch(conn, pk_values)
                _audit(conn, table, pk_values, "UPDATE", user, before, after)
        except sqlite3.IntegrityError as e:
            raise _integrity_error(e) from e
        despues_de_escribir(table, before, after)  # avisos a Make, en segundo plano
        return after

    if UpdateModel.model_fields:
        router.add_api_route(
            item_path,
            _with_signature(update_row, [writer, *pk_params, _param("data", Annotated[UpdateModel, Body()])]),
            methods=["PATCH"], response_model=ReadModel, summary=f"Update {table} row (only the fields sent)",
        )

    def delete_row(user, **pk_kwargs):
        pk_values = [pk_kwargs[c.name] for c in pk]
        try:
            with closing(get_connection()) as conn, conn:
                before = fetch(conn, pk_values)
                if before is None:
                    raise HTTPException(status_code=404, detail="Not found")
                conn.execute(f"DELETE FROM {_quote(table)} WHERE {where_pk}", pk_values)
                _audit(conn, table, pk_values, "DELETE", user, before, None)
        except sqlite3.IntegrityError as e:
            raise _integrity_error(e) from e
        return Response(status_code=204)

    router.add_api_route(
        item_path, _with_signature(delete_row, [writer, *pk_params]),
        methods=["DELETE"], status_code=204, response_class=Response, summary=f"Delete {table} row",
    )
    return router


def _view_router(conn: sqlite3.Connection, view: str, section: str) -> APIRouter:
    columns = _columns(conn, view)
    select_cols = ", ".join(_quote(c.name) for c in columns)
    # View columns have no declared types, so values are returned as stored.
    ReadModel = create_model(f"{view}", **{c.name: (Any, None) for c in columns})
    router = APIRouter(prefix=f"/api/views/{view}", tags=["views"])

    def list_rows(user, limit, offset):
        with closing(get_connection()) as conn:
            rows = conn.execute(f"SELECT {select_cols} FROM {_quote(view)} LIMIT ? OFFSET ?", (limit, offset)).fetchall()
        return [dict(r) for r in rows]

    router.add_api_route(
        "", _with_signature(list_rows, [
            _param("user", Annotated[User, Depends(require_section(section))]),
            _param("limit", Annotated[int, Query(ge=1, le=1000)], 100),
            _param("offset", Annotated[int, Query(ge=0)], 0),
        ]),
        methods=["GET"], response_model=list[ReadModel], summary=f"Read {view}",
    )
    return router


def build_router() -> APIRouter:
    router = APIRouter()
    with closing(get_connection()) as conn:
        existing = {
            r["name"]: r["type"]
            for r in conn.execute("SELECT name, type FROM sqlite_master WHERE type IN ('table', 'view')")
        }
        for table, (read_section, write_section) in TABLE_SECTIONS.items():
            if existing.get(table) != "table":
                raise RuntimeError(f"permissions.py lists table '{table}', which is not in the database")
            router.include_router(_table_router(conn, table, read_section, write_section))
        for view, section in VIEW_SECTIONS.items():
            if existing.get(view) != "view":
                raise RuntimeError(f"permissions.py lists view '{view}', which is not in the database")
            router.include_router(_view_router(conn, view, section))
    unmapped = sorted(n for n in existing if n not in TABLE_SECTIONS and n not in VIEW_SECTIONS and not n.startswith("sqlite_"))
    if unmapped:
        raise RuntimeError(f"No permissions defined in permissions.py for: {', '.join(unmapped)}")
    return router
