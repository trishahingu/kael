from sqlalchemy.orm import Session
from app.models.document import Document


def save_document(
    db: Session,
    user_id: int,
    filename: str,
    file_type: str,
    content: str
):
    document = Document(
        user_id=user_id,
        filename=filename,
        file_type=file_type,
        content=content
    )

    db.add(document)
    db.commit()
    db.refresh(document)
    return document

def get_all_documents(db: Session):
    return db.query(Document).all()