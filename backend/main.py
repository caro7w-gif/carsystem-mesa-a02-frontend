from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from auth import router as auth_router
from config import BACKEND_DIR
from crud import build_router

FRONTEND_DIR = BACKEND_DIR / "frontend"

app = FastAPI(title="CarSystem API")
app.include_router(auth_router)
app.include_router(build_router())


@app.get("/", include_in_schema=False)
def home():
    """The commercial portal is the site's home page."""
    return FileResponse(FRONTEND_DIR / "carsystem-comercial.html")


# The rest of the frontend (admin portal, CSS, JS). Mounted last so /api,
# /auth and /docs are matched first.
app.mount("/", StaticFiles(directory=FRONTEND_DIR, html=True), name="frontend")
