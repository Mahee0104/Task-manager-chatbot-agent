from sqlalchemy.orm import Session

from app.models.user_model import User

from app.utils.hashing import (
    hash_password,
    verify_password
)

from app.utils.jwt_handler import (
    create_access_token
)


def signup_service(user_data, db: Session):

    existing_user = db.query(User).filter(
        User.email == user_data.email
    ).first()

    if existing_user:

        return {
            "error": "Email already exists"
        }

    hashed_pw = hash_password(
        user_data.password
    )

    new_user = User(
        name=user_data.name,
        email=user_data.email,
        password=hashed_pw
    )

    db.add(new_user)

    db.commit()

    db.refresh(new_user)

    return {
        "message": "User created successfully"
    }


def login_service(user_data, db: Session):

    user = db.query(User).filter(
        User.email == user_data.email
    ).first()

    if not user:

        return {
            "error": "Invalid email"
        }

    valid_password = verify_password(
        user_data.password,
        user.password
    )

    if not valid_password:

        return {
            "error": "Invalid password"
        }

    token = create_access_token({
        "user_id": user.id,
        "email": user.email
    })

    return {
        "access_token": token,
        "token_type": "bearer"
    }