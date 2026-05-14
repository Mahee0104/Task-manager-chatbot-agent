from dotenv import load_dotenv

import os


# LOAD .env
load_dotenv()


# JWT
SECRET_KEY = os.getenv(
    "SECRET_KEY",
    "mysecretkey"
)

ALGORITHM = "HS256"

ACCESS_TOKEN_EXPIRE_MINUTES = 60


# GROQ
GROQ_API_KEY = os.getenv(
    "GROQ_API_KEY"
)