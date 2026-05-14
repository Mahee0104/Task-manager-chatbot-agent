from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.schemas.user_schema import (
    UserSignup,
    UserLogin
)

from app.services.auth_service import (
    signup_service,
    login_service
)

from app.config.database import get_db


router = APIRouter()


@router.post("/signup")
def signup(
    user: UserSignup,
    db: Session = Depends(get_db)
):

    return signup_service(user, db)


@router.post("/login")
def login(
    user: UserLogin,
    db: Session = Depends(get_db)
):

    return login_service(user, db)