from sqlalchemy.orm import Session
from app.models.task_model import Task


def add_task(title, user_id, db: Session):

    task = Task(
        title=title,
        user_id=user_id,
        status="pending"
    )

    db.add(task)

    db.commit()

    db.refresh(task)

    return f"Task '{title}' added successfully."


def get_tasks(user_id, db: Session):

    tasks = db.query(Task).filter(
        Task.user_id == user_id
    ).all()

    if not tasks:
        return "No tasks found."

    response = ""

    for task in tasks:

        response += (
            f"{task.id}. "
            f"{task.title} "
            f"({task.status})\n"
        )

    return response


def complete_task(task_id, user_id, db: Session):

    task = db.query(Task).filter(
        Task.id == task_id,
        Task.user_id == user_id
    ).first()

    if not task:
        return "Task not found."

    task.status = "completed"

    db.commit()

    return f"Task '{task.title}' marked as completed."

def summarize_tasks(user_id, db):

    tasks = get_tasks(user_id, db)

    total = len(tasks)

    completed = len([
        t for t in tasks
        if t.status == "completed"
    ])

    pending = len([
        t for t in tasks
        if t.status == "pending"
    ])

    return {
        "total_tasks": total,
        "completed_tasks": completed,
        "pending_tasks": pending
    }

def complete_task(task_id, db):
    task = db.query(Task).filter(Task.id == task_id).first()

    if not task:
        return None

    task.status = "completed"

    db.commit()
    db.refresh(task)

    return task


def find_task_by_title(title, user_id, db):

    return db.query(Task).filter(
        Task.user_id == user_id,
        Task.title.ilike(f"%{title}%")
    ).first()

def update_task(task_id, updated_data, db):

    task = db.query(Task).filter(
        Task.id == task_id
    ).first()

    if not task:
        return None

    for key, value in updated_data.items():
        setattr(task, key, value)

    db.commit()
    db.refresh(task)

    return task