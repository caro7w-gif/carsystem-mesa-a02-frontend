"""User store backed by data/usuarios.csv."""

import csv
import os
import tempfile
from dataclasses import dataclass
from pathlib import Path

DEFAULT_USERS_CSV = Path(__file__).parent / "data" / "usuarios.csv"


@dataclass
class User:
    usuario_id: str
    nombre: str
    email: str
    password_hash: str
    rol: str
    asesor_id: str
    activo: bool


def users_csv_path() -> Path:
    return Path(os.environ.get("USERS_CSV", DEFAULT_USERS_CSV))


def _read_rows() -> tuple[list[str], list[dict[str, str]]]:
    with users_csv_path().open(newline="", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        return list(reader.fieldnames or []), list(reader)


def _to_user(row: dict[str, str]) -> User:
    return User(
        usuario_id=row["usuario_id"],
        nombre=row["nombre"],
        email=row["email"],
        password_hash=row.get("password_hash") or "",
        rol=row["rol"],
        asesor_id=row.get("asesor_id") or "",
        activo=row.get("activo", "").strip() == "1",
    )


def get_user_by_email(email: str) -> User | None:
    email = email.strip().lower()
    _, rows = _read_rows()
    for row in rows:
        if row["email"].strip().lower() == email:
            return _to_user(row)
    return None


def get_user_by_id(usuario_id: str) -> User | None:
    _, rows = _read_rows()
    for row in rows:
        if row["usuario_id"] == usuario_id:
            return _to_user(row)
    return None


def set_password_hash(email: str, password_hash: str) -> bool:
    """Store a password hash for the user. Returns False if the email is unknown."""
    fieldnames, rows = _read_rows()
    email = email.strip().lower()
    for row in rows:
        if row["email"].strip().lower() == email:
            row["password_hash"] = password_hash
            break
    else:
        return False

    # Write to a temp file and swap it in, so a crash can't leave a half-written CSV.
    path = users_csv_path()
    fd, tmp = tempfile.mkstemp(dir=path.parent, suffix=".tmp")
    try:
        with os.fdopen(fd, "w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(rows)
        os.replace(tmp, path)
    except BaseException:
        os.unlink(tmp)
        raise
    return True
