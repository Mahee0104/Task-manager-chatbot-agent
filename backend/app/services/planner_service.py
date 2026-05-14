def create_plan(message):

    tasks = []

    if "exam" in message.lower():

        tasks = [
            "Study DBMS",
            "Study Operating System",
            "Practice Aptitude"
        ]

    return tasks
    