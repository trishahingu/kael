from sqlalchemy.orm import Session

from app.models.chat_message import ChatMessage


def get_recent_messages(
    db: Session,
    session_id: int,
    limit: int = 10,
):
    """
    Fetch the most recent chat messages for a session.
    """
    messages = (
        db.query(ChatMessage)
        .filter(ChatMessage.session_id == session_id)
        .order_by(ChatMessage.created_at.desc())
        .limit(limit)
        .all()
    )

    return list(reversed(messages))


def build_conversation_context(messages):
    """
    Convert chat history into a prompt-friendly format.
    """
    conversation = ""

    for message in messages:
        role = "User" if message.is_user else "Assistant"
        conversation += f"{role}: {message.message}\n"

    return conversation.strip()