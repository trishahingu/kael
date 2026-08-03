from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user

from app.models.user import User

from app.schemas.chat_history import (
    ChatSessionResponse,
    ChatMessageResponse,
)

from app.services.chat_service import (
    create_chat_session,
    get_chat_sessions,
    get_chat_messages,
)

router = APIRouter(
    prefix="/chat-history",
    tags=["Chat History"],
)


@router.post(
    "/session",
    response_model=ChatSessionResponse,
)
def new_session(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_chat_session(
        db,
        current_user.id,
    )


@router.get(
    "/sessions",
    response_model=list[ChatSessionResponse],
)
def list_sessions(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_chat_sessions(
        db,
        current_user.id,
    )


@router.get(
    "/session/{session_id}",
    response_model=list[ChatMessageResponse],
)
def session_messages(
    session_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_chat_messages(
        db,
        session_id,
    )