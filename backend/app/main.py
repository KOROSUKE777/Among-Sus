from fastapi import FastAPI

app = FastAPI(title="ScamCheck")


@app.get("/health")
def health():
    return {"status": "ok"}