import numpy as np
from sqlalchemy.orm import Session
from app.models.document import Document
from app.models.document_chunk import DocumentChunk
from app.ai.embeddings import generate_embedding


def cosine_similarity(vec1, vec2):
    vec1 = np.array(vec1)
    vec2 = np.array(vec2)

    return np.dot(vec1, vec2) / (
        np.linalg.norm(vec1) * np.linalg.norm(vec2)
    )


def retrieve_relevant_chunks(
    db: Session,
    user_id: int,
    question: str,
    top_k: int = 5
):
    question_embedding = generate_embedding(question)

    chunks = db.query(DocumentChunk).filter(DocumentChunk.user_id == user_id).all()

    scored_chunks = []

    for chunk in chunks:
        if chunk.embedding is None:
            continue

        score = cosine_similarity(
            question_embedding,
            chunk.embedding
        )

        scored_chunks.append((score, chunk))

    scored_chunks.sort(
        key=lambda x: x[0],
        reverse=True
    )

    return [
        chunk
        for score, chunk in scored_chunks[:top_k]
    ]