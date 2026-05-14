from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config.database import (
    Base,
    engine
)
from app.models.task_model import Task
from app.routes.auth_routes import router as auth_router
from app.routes.student_routes import router as student_router
from app.routes.chat_routes import router as chat_router
from app.routes.task_routes import router as task_router
from app.scheduler.scheduler import scheduler
from app.scheduler.reminder_service import check_pending_tasks
Base.metadata.create_all(bind=engine)

app = FastAPI()

scheduler.add_job(
    check_pending_tasks,
    "interval",
    minutes=1
)
# CORS
app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)


# ROUTES
app.include_router(auth_router)

app.include_router(student_router)

app.include_router(chat_router)
app.include_router(task_router)

@app.get("/")
def home():

    return {
        "message": "FastAPI Backend Running Successfully"
    }