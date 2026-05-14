from pydantic import BaseModel

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    message: str
    reply: str

class ChatHistoryItem(BaseModel):
    id: int
    user_message: str
    bot_response: str

    class Config:
        from_attributes = True
        