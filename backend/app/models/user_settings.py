from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    ForeignKey,
)
from sqlalchemy.orm import relationship

from app.core.database import Base


class UserSettings(Base):
    __tablename__ = "user_settings"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False,
        index=True,
    )

    ai_model = Column(
        String(50),
        default="Gemini",
        nullable=False,
    )

    response_style = Column(
        String(30),
        default="Balanced",
        nullable=False,
    )

    theme = Column(
        String(20),
        default="Dark",
        nullable=False,
    )

    memory_enabled = Column(
        Boolean,
        default=True,
        nullable=False,
    )

    auto_save_memory = Column(
        Boolean,
        default=True,
        nullable=False,
    )