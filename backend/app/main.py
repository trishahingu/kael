from fastapi import FastAPI

from app.core.database import Base, engine
from app.models.user import User  # Import the model
from app.api.auth import router as auth_router
from app.api.users import router as users_router
from app.api.memory import router as memory_router
from app.api.chat import router as chat_router
from app.api.document import router as document_router
from app.models.memory import Memory
app = FastAPI(
    title="KAEL API",
    version="1.0.0",
    description="Digital Cognitive Twin Platform",
)
Base.metadata.create_all(bind=engine)
app.include_router(auth_router)
app.include_router(users_router)
app.include_router(memory_router)
app.include_router(document_router)
app.include_router(chat_router)
@app.get("/")
def home():
    return {"message": "Welcome to KAEL 🚀"}


@app.get("/health")
def health():
    return {"status": "Healthy"}