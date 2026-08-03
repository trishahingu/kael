from datetime import datetime

from pydantic import BaseModel


class CreateSessionResponse(BaseModel):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True


class MessageResponse(BaseModel):
    id: int
    session_id: int
    is_user: bool
    message: str
    created_at: datetime

    class Config:
        from_attributes = True