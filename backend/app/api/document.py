import os
import shutil
from app.core.dependencies import get_current_user
from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
from app.utils.text_chunker import chunk_text
from app.services.document_chunk_service import save_chunks
from app.core.database import get_db
from app.utils.file_reader import read_pdf, read_docx
from app.services.document_service import (
    save_document,
    get_all_documents
)

# Create router FIRST
router = APIRouter(
    prefix="/documents",
    tags=["Documents"],
)

UPLOAD_FOLDER = "uploads"


@router.get("/")
def health_check():
    return {
        "message": "Document API is working!"
    }


@router.get("/list")
def list_documents(db: Session = Depends(get_db)):
    documents = get_all_documents(db)

    return [
        {
            "id": doc.id,
            "filename": doc.filename,
            "file_type": doc.file_type,
            "created_at": doc.created_at
        }
        for doc in documents
    ]


@router.post("/upload")
def upload_document(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    os.makedirs(UPLOAD_FOLDER, exist_ok=True)

    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    if file.filename.lower().endswith(".pdf"):
        content = read_pdf(file_path)
        file_type = "pdf"

    elif file.filename.lower().endswith(".docx"):
        content = read_docx(file_path)
        file_type = "docx"

    else:
        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX files are supported."
        )

    # Temporary user ID
    user_id = 1

    document = save_document(
        db=db,
        user_id=user_id,
        filename=file.filename,
        file_type=file_type,
        content=content
    )
    chunks = chunk_text(content)

    save_chunks(
        db=db,
        document_id=document.id,
        chunks=chunks
    )
    return {
    "message": "Document uploaded successfully!",
    "document_id": document.id,
    "filename": document.filename,
    "chunks_created": len(chunks)
}