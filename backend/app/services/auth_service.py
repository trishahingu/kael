from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user import UserCreate
from app.core.security import hash_password
from app.core.security import verify_password, create_access_token

def login_user(db: Session, email: str, password: str):
    user = db.query(User).filter(User.email == email).first()

    print("=" * 50)
    print("Email Entered :", email)
    print("Password Entered :", password)

    if not user:
        print("❌ User not found")
        return None

    print("User Email :", user.email)
    print("Stored Hash :", user.password)

    valid = verify_password(password, user.password)
    print("Password Valid :", valid)

    if not valid:
        return None

    token = create_access_token(
        data={"sub": str(user.id)}
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }



def create_user(db: Session, user: UserCreate):
    existing = db.query(User).filter(User.email == user.email).first()

    if existing:
        return None

    new_user = User(
        full_name=user.full_name,
        email=user.email,
        password=hash_password(user.password)
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user