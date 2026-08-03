from sqlalchemy.orm import Session

from app.models.memory import Memory
from app.ai.embeddings import generate_embedding
from app.ai.memory_classifier import classify_memory

def create_memory(db: Session, user_id: int, content: str):

    embedding = generate_embedding(content)

    metadata = classify_memory(content)

    new_memory = Memory(
        user_id=user_id,
        content=content,
        embedding=embedding,
        category=metadata["category"],
        importance=metadata["importance"],
        tags=metadata["tags"]
    )

    db.add(new_memory)
    db.commit()
    db.refresh(new_memory)

    return new_memory

def update_memory(db: Session, memory_id: int, data):
    memory = db.query(Memory).filter(Memory.id == memory_id).first()

    if not memory:
        return None

    if data.content is not None:
        memory.content = data.content
        memory.embedding = generate_embedding(data.content)

    if data.category is not None:
        memory.category = data.category

    if data.importance is not None:
        memory.importance = data.importance

    if data.tags is not None:
        memory.tags = data.tags

    db.commit()
    db.refresh(memory)

    return memory
def delete_memory(db: Session, memory_id: int):
    memory = db.query(Memory).filter(Memory.id == memory_id).first()

    if not memory:
        return False

    db.delete(memory)
    db.commit()

    return True
def search_memories(db: Session, user_id: int, keyword: str):
    return (
        db.query(Memory)
        .filter(
            Memory.user_id == user_id,
            Memory.content.ilike(f"%{keyword}%")
        )
        .all()
    )
def get_by_category(
    db: Session,
    user_id: int,
    category: str,
):
    return (
        db.query(Memory)
        .filter(
            Memory.user_id == user_id,
            Memory.category == category
        )
        .all()
    )
def get_memories(db: Session, user_id: int):
    return (
        db.query(Memory)
        .filter(Memory.user_id == user_id)
        .all()
    )