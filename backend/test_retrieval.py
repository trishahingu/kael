from app.models.document import Document
from app.models.document_chunk import DocumentChunk

from app.core.database import SessionLocal
from app.services.retrieval_service import retrieve_relevant_chunks

db = SessionLocal()

results = retrieve_relevant_chunks(
    db,
    "What is artificial intelligence?"
)

for chunk in results:
    print("=" * 50)
    print(chunk.content[:300])