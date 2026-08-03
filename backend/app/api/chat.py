from app.ai.conversation import (
    get_recent_messages,
    build_conversation_context,
)

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.core.database import get_db
from app.core.dependencies import get_current_user

from app.services.chat_service import save_message
from app.services.memory_service import create_memory

from app.models.user import User

from app.ai.retrieval import retrieve_memories
from app.ai.prompts import build_prompt
from app.ai.gemini import ask_gemini


router = APIRouter(
    prefix="/chat",
    tags=["AI Chat"]
)


class ChatRequest(BaseModel):
    session_id: int
    message: str


def should_save_memory(message: str) -> bool:
    """
    Decide whether a chat message is meaningful enough
    to save into KAEL memory.
    """

    message = message.strip()

    # Ignore empty messages
    if not message:
        return False

    # Ignore very short messages
    if len(message) < 10:
        return False

    # Ignore common casual messages
    ignored_messages = {
        "hello",
        "hello kael",
        "thank you",
        "thanks",
        "good morning",
        "good night",
        "how are you",
        "what's up",
    }

    if message.lower() in ignored_messages:
        return False

    return True


@router.post("/")
def chat(
    request: ChatRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    # ==========================================
    # 1. RETRIEVE EXISTING MEMORIES
    # ==========================================

    memories = retrieve_memories(
        db,
        current_user.id,
        request.message,
    )

    memory_texts = [
        memory.content
        for memory in memories
    ]

    # ==========================================
    # 2. SAVE USER MESSAGE TO CHAT HISTORY
    # ==========================================

    save_message(
        db=db,
        session_id=request.session_id,
        message=request.message,
        is_user=True,
    )

    # ==========================================
    # 3. AUTOMATICALLY SAVE USER MESSAGE
    #    INTO LONG-TERM MEMORY
    # ==========================================

    memory_saved = False

    if should_save_memory(request.message):

        try:
            create_memory(
                db,
                current_user.id,
                request.message.strip(),
            )

            memory_saved = True

        except Exception as error:
            # Memory failure should NOT break chat.
            print(
                "Automatic memory save failed:",
                error
            )

    # ==========================================
    # 4. GET RECENT CONVERSATION
    # ==========================================

    recent_messages = get_recent_messages(
        db=db,
        session_id=request.session_id,
    )

    conversation_context = (
        build_conversation_context(
            recent_messages
        )
    )

    # ==========================================
    # 5. BUILD AI PROMPT
    # ==========================================

    prompt = build_prompt(
        question=request.message,
        memories=memory_texts,
        conversation=conversation_context,
    )

    # ==========================================
    # 6. ASK GEMINI
    # ==========================================

    answer = ask_gemini(prompt)

    # ==========================================
    # 7. SAVE AI RESPONSE
    # ==========================================

    save_message(
        db=db,
        session_id=request.session_id,
        message=answer,
        is_user=False,
    )

    # ==========================================
    # 8. RETURN RESPONSE
    # ==========================================

    return {
        "question": request.message,
        "answer": answer,
        "retrieved_memories": memory_texts,
        "memory_saved": memory_saved,
    }