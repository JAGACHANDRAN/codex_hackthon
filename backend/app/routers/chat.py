from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import ChatHistory
from app.schemas import ChatRequest, ChatResponse
from app.services.ai_service import ai_service

router = APIRouter(prefix="/api", tags=["Chat"])

@router.post("/chat", response_model=ChatResponse)
def chat_with_ai(req: ChatRequest, db: Session = Depends(get_db)):
    res = ai_service.answer_chat_question(req.message)

    # Save to ChatHistory DB table
    log = ChatHistory(
        user_id=1,
        message=req.message,
        response=res["response"],
        intent=res["intent"]
    )
    db.add(log)
    db.commit()

    return res
