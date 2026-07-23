from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.core.database import get_db
from app.core.dependencies import get_current_user

from app.models.user import User

from app.ai.retrieval import retrieve_memories
from app.ai.prompts import build_prompt
from app.ai.gemini import ask_gemini

router = APIRouter(
    prefix="/chat",
    tags=["AI Chat"]
)


class ChatRequest(BaseModel):
    message: str


@router.post("/")
def chat(
    request: ChatRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    # Retrieve relevant memories
    memories = retrieve_memories(
        db,
        current_user.id,
        request.message,
    )

    memory_texts = [memory.content for memory in memories]

    # Build AI prompt
    prompt = build_prompt(
        question=request.message,
        memories=memory_texts,
    )

    # Ask Gemini
    answer = ask_gemini(prompt)

    return {
        "question": request.message,
        "answer": answer,
        "retrieved_memories": memory_texts,
    }