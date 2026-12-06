"""Login endpoint and dependencies for protecting routes."""

from contextlib import closing
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel

from db import get_connection
from security import create_access_token, decode_access_token, verify_password
from users import User, get_user_by_email, get_user_by_id

router = APIRouter(prefix="/auth", tags=["auth"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserOut(BaseModel):
    usuario_id: str
    nombre: str
    email: str
    rol: str
    asesor_id: str | None = None
    # Section -> level ('ver', 'editar' or 'admin') from rol_permiso, so the
    # frontend can show the views this role may open.
    permisos: dict[str, str] = {}


def _unauthorized(detail: str) -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail=detail,
        headers={"WWW-Authenticate": "Bearer"},
    )


def get_current_user(token: Annotated[str, Depends(oauth2_scheme)]) -> User:
    usuario_id = decode_access_token(token)
    user = get_user_by_id(usuario_id) if usuario_id else None
    if user is None or not user.activo:
        raise _unauthorized("Invalid or expired token")
    return user


CurrentUser = Annotated[User, Depends(get_current_user)]


def require_roles(*roles: str):
    """Dependency that allows only users whose `rol` is in `roles`."""

    def checker(user: CurrentUser) -> User:
        if user.rol not in roles:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not allowed for your role")
        return user

    return checker


@router.post("/login", response_model=Token)
def login(form: Annotated[OAuth2PasswordRequestForm, Depends()]) -> Token:
    """Log in with email (sent as `username`) and password."""
    user = get_user_by_email(form.username)
    valid = verify_password(form.password, user.password_hash if user else None)
    # Same error for unknown email, wrong password, no password set or inactive
    # account, so the response doesn't reveal which accounts exist.
    if not (user and valid and user.activo):
        raise _unauthorized("Incorrect email or password")
    return Token(access_token=create_access_token(user.usuario_id))


@router.get("/me", response_model=UserOut)
def me(user: CurrentUser) -> UserOut:
    with closing(get_connection()) as conn:
        rows = conn.execute("SELECT seccion, nivel FROM rol_permiso WHERE rol = ?", (user.rol,)).fetchall()
    return UserOut(
        usuario_id=user.usuario_id,
        nombre=user.nombre,
        email=user.email,
        rol=user.rol,
        asesor_id=user.asesor_id or None,
        permisos={r["seccion"]: r["nivel"] for r in rows},
    )
