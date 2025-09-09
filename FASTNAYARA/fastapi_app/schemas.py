from pydantic import BaseModel
from typing import Optional
from enum import Enum

class UserAreaEnum(str, Enum):
    design = "design"
    marketing = "marketing"
    desenvolvimento = "desenvolvimento"

# User schemas
class UserCreate(BaseModel):
    email: str
    password: str
    area: UserAreaEnum

class UserLogin(BaseModel):
    email: str
    password: str

class UserResponse(BaseModel):
    id: int
    email: str
    area: str
    
    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str
    email: str
    area: str

# Portfolio schemas
class PortfolioCreate(BaseModel):
    title: str
    description: str
    image: str
    link: Optional[str] = None

class PortfolioResponse(BaseModel):
    id: int
    title: str
    description: str
    image: str
    link: Optional[str] = None
    
    class Config:
        orm_mode = True

class PortfolioPublicResponse(BaseModel):
    id: int
    title: str
    description: str
    image: str
    link: Optional[str] = None
    user_email: str
    user_area: str

class PortfolioDelete(BaseModel):
    project_id: int

# Password reset schemas
class ForgotPasswordRequest(BaseModel):
    email: str

class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str

class Message(BaseModel):
    message: str
