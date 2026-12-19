from pathlib import Path
from fastapi import FastAPI  # type: ignore[import-not-found]
from fastapi.staticfiles import StaticFiles  # type: ignore[import-not-found]
from pydantic import BaseModel  # type: ignore[import-not-found]
from .scorer import score_message

app = FastAPI(title="ScamCheck")


class Msg(BaseModel):
    text: str


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/check")
def check(m: Msg):
    return score_message(m.text[:5000])


# MUST stay last, otherwise it would swallow /check and /health
STATIC = Path(__file__).resolve().parent.parent / "static"
app.mount("/", StaticFiles(directory=STATIC, html=True), name="static")