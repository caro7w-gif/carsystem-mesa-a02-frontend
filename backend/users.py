"""User store backed by the `usuarios` table in the SQLite database."""

from contextlib import closing
from dataclasses import dataclass
from sqlite3 import Row

from db import get_connection


@dataclass
class User:
    usuario_id: str
    nombre: str
    email: str
    password_hash: str
    rol: str
    asesor_id: str
    activo: bool


_COLUMNS = "usuario_id, nombre, email, password_hash, rol, asesor_id, activo"


def _to_user(row: Row) -> User:
    return User(
        usuario_id=str(row["usuario_id"]),
        nombre=row["nombre"],
        email=row["email"],
        password_hash=row["password_hash"] or "",
        rol=row["rol"],
        asesor_id=row["asesor_id"] or "",
        activo=bool(row["activo"]),
    )


def get_user_by_email(email: str) -> User | None:
    with closing(get_connection()) as conn:
        row = conn.execute(
            f"SELECT {_COLUMNS} FROM usuarios WHERE lower(email) = lower(?)",
            (email.strip(),),
        ).fetchone()
    return _to_user(row) if row else None


def get_user_by_id(usuario_id: str) -> User | None:
    try:
        uid = int(usuario_id)
    except ValueError:
        return None
    with closing(get_connection()) as conn:
        row = conn.execute(f"SELECT {_COLUMNS} FROM usuarios WHERE usuario_id = ?", (uid,)).fetchone()
    return _to_user(row) if row else None


def set_password_hash(email: str, password_hash: str) -> bool:
    """Store a password hash for the user. Returns False if the email is unknown."""
    with closing(get_connection()) as conn, conn:
        row = conn.execute(
            "SELECT usuario_id FROM usuarios WHERE lower(email) = lower(?)", (email.strip(),)
        ).fetchone()
        if row is None:
            return False
        conn.execute(
            "UPDATE usuarios SET password_hash = ? WHERE usuario_id = ?",
            (password_hash, row["usuario_id"]),
        )
        # The schema requires every write to be audited. This runs from the CLI,
        # so there is no acting user; the hash itself is never logged.
        conn.execute(
            "INSERT INTO auditoria (tabla, registro_id, accion, usuario_id, valor_nuevo) "
            "VALUES ('usuarios', ?, 'UPDATE', NULL, 'password_hash actualizado')",
            (str(row["usuario_id"]),),
        )
    return True
