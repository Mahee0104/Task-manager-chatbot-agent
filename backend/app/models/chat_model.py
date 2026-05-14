from sqlalchemy import Column, Integer, String, ForeignKey

from app.config.database import Base   # must be clean import


class Chat(Base):

    __tablename__ = "chats"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    user_message = Column(String, nullable=False)

    bot_response = Column(String, nullable=False)