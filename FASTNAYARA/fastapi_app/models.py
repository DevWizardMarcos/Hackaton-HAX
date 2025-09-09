from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime, ForeignKey, Enum
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship
from datetime import datetime
from passlib.hash import bcrypt
import enum

Base = declarative_base()

class UserAreaEnum(str, enum.Enum):
    design = "design"
    marketing = "marketing"
    desenvolvimento = "desenvolvimento"

class User(Base):
    __tablename__ = 'users'
    
    id = Column(Integer, primary_key=True)
    email = Column(String(120), unique=True, nullable=False)
    password_hash = Column(String(128), nullable=False)
    area = Column(Enum(UserAreaEnum), nullable=False)
    reset_token = Column(String(128), nullable=True)
    reset_token_expiration = Column(DateTime, nullable=True)
    
    portfolios = relationship('Portfolio', back_populates='user')

    def set_password(self, password: str):
        self.password_hash = bcrypt.hash(password)

    def check_password(self, password: str) -> bool:
        return bcrypt.verify(password, self.password_hash)

class Portfolio(Base):
    __tablename__ = 'portfolios'
    
    id = Column(Integer, primary_key=True)
    title = Column(String(150), nullable=False)
    description = Column(Text, nullable=False)
    image = Column(String(255), nullable=False)
    link = Column(String(255), nullable=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    
    user = relationship('User', back_populates='portfolios')
