from sqlalchemy.orm import Session

from app.models.user_settings import UserSettings
from app.schemas.user_settings import SettingsUpdate


def get_user_settings(
    db: Session,
    user_id: int,
):
    settings = (
        db.query(UserSettings)
        .filter(UserSettings.user_id == user_id)
        .first()
    )

    # Create default settings automatically
    if not settings:
        settings = UserSettings(
            user_id=user_id,
            ai_model="Gemini",
            response_style="Balanced",
            theme="Dark",
            memory_enabled=True,
            auto_save_memory=True,
        )

        db.add(settings)
        db.commit()
        db.refresh(settings)

    return settings


def update_user_settings(
    db: Session,
    user_id: int,
    data: SettingsUpdate,
):
    settings = get_user_settings(db, user_id)

    settings.ai_model = data.ai_model
    settings.response_style = data.response_style
    settings.theme = data.theme
    settings.memory_enabled = data.memory_enabled
    settings.auto_save_memory = data.auto_save_memory

    db.commit()
    db.refresh(settings)

    return settings