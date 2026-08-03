from sqlalchemy.orm import Session

from app.services.retrieval_service import retrieve_relevant_chunks
from app.ai.document_prompt import build_document_prompt
from app.ai.gemini import ask_gemini


def chat_with_document(
    db: Session,
    user_id: int,
    question: str,
):
    # Retrieve the most relevant chunks
    chunks = retrieve_relevant_chunks(
        db=db,
        user_id=user_id,
        question=question,
        top_k=5
    )

    if not chunks:
        return {
            "answer": "No relevant information found in uploaded documents.",
            "sources": []
        }

    # Build prompt
    prompt = build_document_prompt(
        question=question,
        chunks=chunks
    )

    # Ask Gemini
    answer = ask_gemini(prompt)

    return {
        "answer": answer,
        "sources": [
            {
                "document_id": chunk.document_id,
                "chunk_index": chunk.chunk_index
            }
            for chunk in chunks
        ]
    }