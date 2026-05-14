from fastapi import (
    APIRouter,
    Depends
)

from sqlalchemy.orm import Session

from app.config.database import get_db

from app.services.task_service import (
    add_task,
    get_tasks,
    complete_task,
    update_task,
    find_task_by_title,
    summarize_tasks
)

from app.utils.dependencies import (
    get_current_user
)

router = APIRouter(
    prefix="/tasks",
    tags=["Tasks"]
)


# =====================================
# ADD TASK
# =====================================

@router.post("/add")
def create_task(
    title: str,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    return add_task(
        title,
        current_user["user_id"],
        db
    )


# =====================================
# GET TASKS
# =====================================

@router.get("/")
def fetch_tasks(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    return get_tasks(
        current_user["user_id"],
        db
    )


# =====================================
# TASK SUMMARY
# =====================================

@router.get("/summary")
def task_summary(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    return summarize_tasks(
        current_user["user_id"],
        db
    )


# =====================================
# COMPLETE TASK
# =====================================

@router.put("/complete/{task_id}")
def mark_complete(
    task_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    return complete_task(
        task_id,
        db
    )


# =====================================
# UPDATE TASK
# =====================================

@router.put("/update/{task_id}")
def update_existing_task(
    task_id: int,
    updated_data: dict,
    db: Session = Depends(get_db)
):

    return update_task(
        task_id,
        updated_data,
        db
    )