from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import Base, engine
from app.api.document_chat import router as document_chat_router
from app.api.chat_history import router as chat_history_router
from app.models.user_settings import UserSettings
# Import ALL models so SQLAlchemy registers them
from app.models.user import User
from app.api import chat_history
from app.models.memory import Memory
from app.models.document import Document
from app.models.document_chunk import DocumentChunk
from app.models.chat_session import ChatSession
from app.models.chat_message import ChatMessage
# Import routers
from app.api.auth import router as auth_router
from app.api.users import router as users_router
from app.api.memory import router as memory_router
from app.api.chat import router as chat_router
from app.api.document import router as document_router
from app.api import settings
app = FastAPI(
    title="KAEL API",
    version="1.0.0",
    description="Digital Cognitive Twin Platform",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Create database tables
Base.metadata.create_all(bind=engine)

# Register routers
app.include_router(auth_router)
app.include_router(users_router)
app.include_router(memory_router)
app.include_router(document_router)
app.include_router(chat_router)
app.include_router(document_chat_router)
app.include_router(chat_history_router)
app.include_router(chat_history.router)
app.include_router(settings.router)
@app.get("/")
def home():
    return {"message": "Welcome to KAEL 🚀"}


@app.get("/health")
def health():
    return {"status": "Healthy"}