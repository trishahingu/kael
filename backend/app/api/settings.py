from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User

from app.schemas.user_settings import (
    SettingsUpdate,
    SettingsResponse,
)

from app.services.settings_service import (
    get_user_settings,
    update_user_settings,
)


router = APIRouter(
    prefix="/settings",
    tags=["Settings"],
)


@router.get("/", response_model=SettingsResponse)
def get_settings(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_user_settings(
        db,
        current_user.id,
    )


@router.put("/", response_model=SettingsResponse)
def update_settings(
    data: SettingsUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return update_user_settings(
        db,
        current_user.id,
        data,
    )