from sqlalchemy.orm import Session

from app.models.chat_model import Chat

from app.services.agent_service import (
    ask_agent,
    decide_action
)

from app.services.task_service import (
    add_task,
    get_tasks,
    complete_task,
    find_task_by_title
)

from app.services.planner_service import create_plan


def chatbot_service(
    message: str,
    user_id: int,
    db: Session
):

    # -----------------------------------
    # PLANNER / MULTI-STEP EXECUTION
    # -----------------------------------

    if "exam" in message.lower():

        plan = create_plan(message)

        created_tasks = []

        for item in plan:

            add_task(
                title=item,
                user_id=user_id,
                db=db
            )

            created_tasks.append(item)

        ai_response = f"Study plan created: {created_tasks}"

    else:

        # -----------------------------------
        # THINK
        # -----------------------------------

        decision = decide_action(message)

        action = decision.get("action")

        # -----------------------------------
        # ACT
        # -----------------------------------

        if action == "add_task":

            task_text = decision.get("task")

            result = add_task(
                title=task_text,
                user_id=user_id,
                db=db
            )

            ai_response = f"Task added successfully: {task_text}"

        elif action == "show_tasks":

            tasks = get_tasks(user_id, db)

            ai_response = str(tasks)

        elif action == "complete_task":

            task_title = decision.get("task")

            task = find_task_by_title(
                task_title,
                user_id,
                db
            )

            if task:

                complete_task(
                    task.id,
                    db
                )

                ai_response = f"Task completed: {task.title}"

            else:

                ai_response = "Task not found"

        else:

            history = db.query(Chat).filter(
                Chat.user_id == user_id
            ).all()

            ai_response = ask_agent(
                message,
                history
            )

    # -----------------------------------
    # OBSERVE + MEMORY
    # -----------------------------------

    new_chat = Chat(
        user_id=user_id,
        user_message=message,
        bot_response=ai_response
    )

    db.add(new_chat)

    db.commit()

    db.refresh(new_chat)

    return {
        "message": message,
        "reply": ai_response
    }


def get_chat_history(
    user_id: int,
    db: Session
):

    chats = db.query(Chat).filter(
        Chat.user_id == user_id
    ).all()

    return chats