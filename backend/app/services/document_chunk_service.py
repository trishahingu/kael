from sqlalchemy.orm import Session
from app.models.document_chunk import DocumentChunk
from app.ai.embeddings import generate_embedding


def save_chunks(db: Session, document_id: int, chunks: list[str]):
    saved_chunks = []

    for index, chunk in enumerate(chunks):
        embedding = generate_embedding(chunk)

        db_chunk = DocumentChunk(
            document_id=document_id,
            chunk_index=index,
            content=chunk,
            embedding=embedding
        )

        db.add(db_chunk)
        saved_chunks.append(db_chunk)

    db.commit()

    for chunk in saved_chunks:
        db.refresh(chunk)

    return saved_chunks