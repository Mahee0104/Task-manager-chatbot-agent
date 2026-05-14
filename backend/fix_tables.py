import sqlite3

conn = sqlite3.connect("student.db")

cursor = conn.cursor()

# check old table
cursor.execute("DROP TABLE IF EXISTS tasks")

# create fresh table
cursor.execute("""
CREATE TABLE tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    title TEXT,
    status TEXT DEFAULT 'pending',
    due_date TEXT
)
""")

conn.commit()

print("✅ tasks table recreated")

conn.close()