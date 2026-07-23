from pydantic import BaseModel
from typing import Optional
from pydantic import BaseModel


class MemoryUpdate(BaseModel):
    content: Optional[str] = None
    category: Optional[str] = None
    importance: Optional[int] = None
    tags: Optional[list[str]] = None

class MemoryCreate(BaseModel):
    content: str
    category: str = "General"
    importance: int = 5
    tags: list[str] = []


class MemoryResponse(BaseModel):
    id: int
    content: str
    category: str | None = None
    importance: int
    tags: list[str] | None = None

    class Config:
        from_attributes = True