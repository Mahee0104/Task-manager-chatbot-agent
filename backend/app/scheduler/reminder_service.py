from app.config.database import SessionLocal
from app.models.task_model import Task


def check_pending_tasks():

    db = SessionLocal()

    tasks = db.query(Task).filter(
        Task.status == "pending"
    ).all()

    for task in tasks:

        print(f"Reminder: {task.title}")