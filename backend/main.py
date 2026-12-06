from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from asistente.api import router as asistente_router
from auth import router as auth_router
from catalog import router as catalog_router
from config import BACKEND_DIR, DB_PATH
from crud import build_router
from init_db import create_database

FRONTEND_DIR = BACKEND_DIR / "frontend"

# Create the database on first launch. An existing database is never rebuilt
# here (that would erase passwords); use `python init_db.py --force` for that.
if not DB_PATH.exists():
    create_database(DB_PATH)

app = FastAPI(title="CarSystem API")
app.include_router(auth_router)
app.include_router(catalog_router)
app.include_router(asistente_router)
app.include_router(build_router())


@app.get("/", include_in_schema=False)
def home():
    """The commercial portal is the site's home page."""
    return FileResponse(FRONTEND_DIR / "carsystem-comercial.html")


# The rest of the frontend (admin portal, CSS, JS). Mounted last so /api,
# /auth and /docs are matched first.
app.mount("/", StaticFiles(directory=FRONTEND_DIR, html=True), name="frontend")
