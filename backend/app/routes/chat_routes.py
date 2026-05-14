from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from app.config.database import get_db
from app.schemas.chat_schema import ChatRequest, ChatResponse, ChatHistoryItem
from app.services.chat_service import chatbot_service, get_chat_history
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/chat", tags=["Chat"])  # ✅ tags=["Chat"] is important

@router.post("/send", response_model=ChatResponse)
def send_message(
    data: ChatRequest,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return chatbot_service(data.message, current_user["user_id"], db)


@router.get("/history", response_model=List[ChatHistoryItem])
def history(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return get_chat_history(current_user["user_id"], db)