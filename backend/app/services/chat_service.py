from sqlalchemy.orm import Session

from app.models.chat_session import ChatSession
from app.models.chat_message import ChatMessage


def create_chat_session(db: Session, user_id: int):
    session = ChatSession(
        user_id=user_id,
        title="New Chat"
    )

    db.add(session)
    db.commit()
    db.refresh(session)

    return session


def generate_chat_title(message: str):
    """
    Create a simple title from the user's first message.
    """

    cleaned_message = message.strip()

    if not cleaned_message:
        return "New Chat"

    # Keep title reasonably short
    if len(cleaned_message) > 45:
        cleaned_message = cleaned_message[:45].rstrip() + "..."

    return cleaned_message


def update_session_title(
    db: Session,
    session_id: int,
    message: str
):
    """
    Update title only when the session still has
    the default 'New Chat' title.
    """

    session = (
        db.query(ChatSession)
        .filter(ChatSession.id == session_id)
        .first()
    )

    if not session:
        return None

    if session.title == "New Chat":
        session.title = generate_chat_title(message)

        db.commit()
        db.refresh(session)

    return session


def save_message(
    db: Session,
    session_id: int,
    message: str,
    is_user: bool
):
    chat_message = ChatMessage(
        session_id=session_id,
        message=message,
        is_user=is_user
    )

    db.add(chat_message)
    db.commit()
    db.refresh(chat_message)

    # If this is the user's first message,
    # use it to create the session title.
    if is_user:
        update_session_title(
            db=db,
            session_id=session_id,
            message=message
        )

    return chat_message


def get_chat_messages(
    db: Session,
    session_id: int
):
    return (
        db.query(ChatMessage)
        .filter(ChatMessage.session_id == session_id)
        .order_by(ChatMessage.created_at.asc())
        .all()
    )


def get_chat_sessions(
    db: Session,
    user_id: int
):
    return (
        db.query(ChatSession)
        .filter(ChatSession.user_id == user_id)
        .order_by(ChatSession.created_at.desc())
        .all()
    )