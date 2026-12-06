from fastapi import FastAPI

from auth import router as auth_router
from crud import build_router

app = FastAPI(title="CarSystem API")
app.include_router(auth_router)
app.include_router(build_router())


@app.get("/")
def hello_world():
    return {"message": "Hello, World!"}
