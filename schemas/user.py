# Schemas para validação de dados do usuário

from pydantic import BaseModel

class UserCreate(BaseModel):
    username: str
    senha: str

class UserLogin(BaseModel):
    username: str
    senha: str