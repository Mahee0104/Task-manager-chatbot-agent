from fastapi import (
    APIRouter,
    Depends
)

from sqlalchemy.orm import Session

from app.schemas.student_schema import (
    StudentCreate
)

from app.services.student_service import (
    create_student_service,
    get_students_service
)

from app.config.database import (
    get_db
)

from app.services.student_service import (
    create_student_service,
    get_students_service,
    get_student_by_id_service,
    update_student_service,
    delete_student_service
)
from app.utils.dependencies import (
    get_current_user
)
router = APIRouter()


@router.post("/students")
def create_student(
    student: StudentCreate,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    return create_student_service(
        student,
        db
    )


@router.get("/students")
def get_students(
    db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)
):

    return get_students_service(db)

@router.get("/students/{student_id}")
def get_student_by_id(
    student_id: int,
    db: Session = Depends(get_db),current_user: dict = Depends(get_current_user)
):

    return get_student_by_id_service(
        student_id,
        db
    )

@router.put("/students/{student_id}")
def update_student(
    student_id: int,
    student: StudentCreate,
    db: Session = Depends(get_db),current_user: dict = Depends(get_current_user)
):

    return update_student_service(
        student_id,
        student,
        db
    )

@router.delete("/students/{student_id}")
def delete_student(
    student_id: int,
    db: Session = Depends(get_db),current_user: dict = Depends(get_current_user)
):

    return delete_student_service(
        student_id,
        db
    )