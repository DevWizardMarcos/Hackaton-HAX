# Modelo ORM do usuário

# Modelo do usuário

class User:
    def __init__(self, username: str, senha_hash: str):
        self.username = username
        self.senha_hash = senha_hash