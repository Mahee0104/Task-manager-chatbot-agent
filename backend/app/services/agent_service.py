from groq import Groq
import os
import json

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


# -----------------------------------
# THINK
# AI decides what to do
# -----------------------------------

def decide_action(message):

    message = message.lower()

    if "add task" in message:

        return {
            "action": "add_task"
        }

    elif "finished" in message or "completed" in message:

        return {
            "action": "complete_task"
        }

    elif "update" in message or "change" in message:

        return {
            "action": "update_task"
        }

    else:

        return {
            "action": "chat"
        }
# -----------------------------------
# NORMAL CHAT
# -----------------------------------

def ask_agent(message, history):

    conversation = ""

    for chat in history[-5:]:

        conversation += f"""
User: {chat.user_message}
Assistant: {chat.bot_response}
"""

    prompt = f"""
You are a smart AI Task Assistant.

Conversation:
{conversation}

User:
{message}

Give a helpful response.
"""

    try:

        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        return response.choices[0].message.content

    except Exception as e:

        return f"Error: {str(e)}"