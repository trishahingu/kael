from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from fastapi import Query
from app.services.memory_service import get_by_category
from app.core.database import get_db
from app.core.dependencies import get_current_user

from app.models.user import User
from app.schemas.memory import (
    MemoryCreate,
    MemoryUpdate,
    MemoryResponse
)

from app.services.memory_service import (
    create_memory,
    get_memories,
    update_memory,
    delete_memory,
    search_memories
)

router = APIRouter(
    prefix="/memory",
    tags=["Memory"]
)
@router.get("/category/{category}")
def category_api(
    category: str,
    user_id: int,
    db: Session = Depends(get_db),
):
    return get_by_category(
        db,
        user_id,
        category
    )
@router.put("/{memory_id}", response_model=MemoryResponse)
def update_memory_api(
    memory_id: int,
    memory: MemoryUpdate,
    db: Session = Depends(get_db),
):
    return update_memory(db, memory_id, memory)
@router.delete("/{memory_id}")
def delete_memory_api(
    memory_id: int,
    db: Session = Depends(get_db),
):
    success = delete_memory(db, memory_id)

    if not success:
        return {"message": "Memory not found"}

    return {"message": "Memory deleted successfully"}
@router.get("/search")
def search_memory_api(
    keyword: str = Query(...),
    user_id: int = Query(...),
    db: Session = Depends(get_db),
):
    return search_memories(
        db,
        user_id,
        keyword
    )

@router.post("/", response_model=MemoryResponse)
def add_memory(
    data: MemoryCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_memory(
        db,
        current_user.id,
        data.content
    )


@router.get("/", response_model=list[MemoryResponse])
def list_memory(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_memories(db, current_user.id)