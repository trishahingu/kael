from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.user import UserCreate, UserResponse
from app.services.auth_service import create_user
from app.schemas.user import UserLogin
from app.services.auth_service import login_user
router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    result = login_user(db, user.email, user.password)

    if result is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    return result
@router.post("/register", response_model=UserResponse)
def register(user: UserCreate, db: Session = Depends(get_db)):
    created = create_user(db, user)

    if created is None:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    return created