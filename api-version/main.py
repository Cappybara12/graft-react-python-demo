"""The same three functions the usual way: FastAPI routes plus response models."""
import re
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from backend.topic_service import TOPICS, DRAFTS

app = FastAPI()


class Topic(BaseModel):
    id: int
    title: str
    status: str


class Draft(BaseModel):
    filename: str
    content: str


@app.get("/status")
def status() -> dict:
    return {"message": f"{len(TOPICS)} topics in the queue"}


@app.get("/topics", response_model=list[Topic])
def topics():
    return TOPICS


@app.post("/drafts")
def save_draft(draft: Draft) -> dict:
    if not re.fullmatch(r"[A-Za-z0-9_-]+\.md", draft.filename):
        raise HTTPException(400, "filename must look like my-draft.md")
    DRAFTS.mkdir(exist_ok=True)
    (DRAFTS / draft.filename).write_text(draft.content)
    return {"message": f"saved {draft.filename}"}
