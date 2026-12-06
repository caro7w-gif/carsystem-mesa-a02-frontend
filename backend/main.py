from fastapi import FastAPI

app = FastAPI(title="CarSystem API")


@app.get("/")
def hello_world():
    return {"message": "Hello, World!"}
