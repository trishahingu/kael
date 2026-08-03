from sqlalchemy.orm import Session

from app.models.memory import Memory
from app.ai.embeddings import generate_embedding
from app.ai.similarity import cosine_similarity


def retrieve_memories(
    db: Session,
    user_id: int,
    query: str,
    limit: int = 5,
):
    """
    Semantic retrieval using cosine similarity.
    """

    query_embedding = generate_embedding(query)

    memories = (
        db.query(Memory)
        .filter(Memory.user_id == user_id)
        .all()
    )

    scored_memories = []

    for memory in memories:

        if not memory.embedding:
            continue

        score = cosine_similarity(
            query_embedding,
            memory.embedding
        )

        scored_memories.append((score, memory))

    scored_memories.sort(
        key=lambda item: item[0],
        reverse=True
    )

    return [
        memory
        for score, memory in scored_memories[:limit]
        if score > 0.30
    ]