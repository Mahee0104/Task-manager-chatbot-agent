from pydantic import (
    BaseModel,
    EmailStr
)


class StudentCreate(BaseModel):

    name: str

    age: int

    course: str

    email: EmailStr