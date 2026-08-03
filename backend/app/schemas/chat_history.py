from datetime import datetime
from pydantic import BaseModel


class ChatSessionResponse(BaseModel):
    id: int
    title: str
    created_at: datetime

    class Config:
        from_attributes = True


class ChatMessageResponse(BaseModel):
    id: int
    session_id: int
    message: str
    is_user: bool
    created_at: datetime

    class Config:
        from_attributes = True