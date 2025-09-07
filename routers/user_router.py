# Rotas para cadastro/login de usuário

from fastapi import APIRouter, HTTPException
from schemas.user import UserCreate, UserLogin
from models.user_model import User
from providers.hash_provider import gerar_hash, verificar_hash
from database.connection import add_user, get_user

router = APIRouter()

@router.post("/register")
def register(user: UserCreate):
    if get_user(user.username):
        raise HTTPException(status_code=400, detail="Usuário já existe")
    senha_hash = gerar_hash(user.senha)
    novo_usuario = User(username=user.username, senha_hash=senha_hash)
    add_user(novo_usuario)
    return {"msg": "Usuário cadastrado com sucesso"}

@router.post("/login")
def login(user: UserLogin):
    usuario = get_user(user.username)
    if not usuario or not verificar_hash(user.senha, usuario.senha_hash):
        raise HTTPException(status_code=401, detail="Credenciais inválidas")
    return {"msg": "Login realizado com sucesso"}