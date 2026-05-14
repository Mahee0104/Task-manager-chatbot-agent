from sqlalchemy import (
    Column,
    Integer,
    String
)

from app.config.database import Base


class Student(Base):

    __tablename__ = "students"


    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(String)

    age = Column(Integer)

    course = Column(String)

    email = Column(
        String,
        unique=True
    )