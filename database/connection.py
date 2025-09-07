# Conexão com MySQL

from models.user_model import User

# Mock database
users_db = {}

def add_user(user: User):
    users_db[user.username] = user

def get_user(username: str):
    return users_db.get(username)