from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.services.document_chat_service import chat_with_document

router = APIRouter(
    prefix="/chat",
    tags=["Document Chat"]
)


class ChatRequest(BaseModel):
    question: str


@router.post("/document")
def document_chat(
    request: ChatRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return chat_with_document(
        db=db,
        user_id=current_user.id,
        question=request.question
    )