from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from auth import router as auth_router
from config import BACKEND_DIR
from crud import build_router

app = FastAPI(title="CarSystem API")
app.include_router(auth_router)
app.include_router(build_router())

# Serve the frontend at the root URL. Mounted last so /api, /auth and /docs
# are matched first; html=True serves index.html for "/".
app.mount("/", StaticFiles(directory=BACKEND_DIR / "frontend", html=True), name="frontend")
