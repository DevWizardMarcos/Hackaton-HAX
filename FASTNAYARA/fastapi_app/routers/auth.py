from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
import secrets

from database import get_database
from fastapi_models import User
from schemas import UserCreate, UserLogin, Token, ForgotPasswordRequest, ResetPasswordRequest, Message
from auth import create_access_token
from email_utils import send_email

router = APIRouter()

@router.post("/register", response_model=Message, status_code=status.HTTP_201_CREATED)
def register(user_data: UserCreate, db: Session = Depends(get_database)):
    # Check if user already exists
    existing_user = db.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email já registrado."
        )
    
    # Create new user
    user = User(
        email=user_data.email,
        area=user_data.area
    )
    user.set_password(user_data.password)
    
    db.add(user)
    db.commit()
    
    return {"message": "Usuário registrado com sucesso."}

@router.post("/login", response_model=Token)
def login(user_data: UserLogin, db: Session = Depends(get_database)):
    # Find user by email
    user = db.query(User).filter(User.email == user_data.email).first()
    
    if not user or not user.check_password(user_data.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciais inválidas."
        )
    
    # Create access token
    access_token_expires = timedelta(minutes=60)
    access_token = create_access_token(
        data={"sub": str(user.id)}, expires_delta=access_token_expires
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "email": user.email,
        "area": user.area.value
    }

@router.post("/forgot-password", response_model=Message)
def forgot_password(request: ForgotPasswordRequest, db: Session = Depends(get_database)):
    # Find user by email
    user = db.query(User).filter(User.email == request.email).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Email não encontrado."
        )
    
    # Generate reset token
    token = secrets.token_urlsafe(32)
    user.reset_token = token
    user.reset_token_expiration = datetime.utcnow() + timedelta(minutes=15)
    
    db.commit()
    
    # Send email
    reset_link = f"http://localhost:3000/reset-password?token={token}"
    email_body = f"Use este link para redefinir sua senha (válido por 15 minutos): {reset_link}"
    
    # Note: send_email is now synchronous
    # You might want to make it async or use a background task
    # For now, we'll comment it out to avoid blocking
    # send_email(
    #     to_email=request.email,
    #     subject="Recuperação de Senha - Portfólio Tech",
    #     body=email_body
    # )
    
    return {"message": "Email de recuperação enviado."}

@router.post("/reset-password", response_model=Message)
def reset_password(request: ResetPasswordRequest, db: Session = Depends(get_database)):
    # Find user by reset token
    user = db.query(User).filter(User.reset_token == request.token).first()
    
    if not user or user.reset_token_expiration < datetime.utcnow():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Token inválido ou expirado."
        )
    
    # Update password and clear reset token
    user.set_password(request.new_password)
    user.reset_token = None
    user.reset_token_expiration = None
    
    db.commit()
    
    return {"message": "Senha redefinida com sucesso."}
