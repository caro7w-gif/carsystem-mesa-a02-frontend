from fastapi import FastAPI

from auth import router as auth_router

app = FastAPI(title="CarSystem API")
app.include_router(auth_router)


@app.get("/")
def hello_world():
    return {"message": "Hello, World!"}
