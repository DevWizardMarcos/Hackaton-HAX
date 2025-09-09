from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from database import get_database
from fastapi_models import User, Portfolio
from schemas import PortfolioCreate, PortfolioResponse, PortfolioPublicResponse, PortfolioDelete, Message
from auth import get_current_user

router = APIRouter()

@router.post("/", response_model=Message, status_code=status.HTTP_201_CREATED)
def create_portfolio(
    portfolio_data: PortfolioCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_database)
):
    portfolio = Portfolio(
        title=portfolio_data.title,
        description=portfolio_data.description,
        image=portfolio_data.image,
        link=portfolio_data.link,
        user_id=current_user.id
    )
    
    db.add(portfolio)
    db.commit()
    
    return {"message": "Projeto adicionado ao portfólio."}

@router.get("/", response_model=dict)
def get_user_portfolios(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_database)
):
    portfolios = db.query(Portfolio).filter(Portfolio.user_id == current_user.id).all()
    
    portfolio_list = []
    for p in portfolios:
        portfolio_list.append({
            "id": p.id,
            "title": p.title,
            "description": p.description,
            "image": p.image,
            "link": p.link
        })
    
    return {"portfolios": portfolio_list}

@router.delete("/", response_model=Message)
def delete_portfolio(
    portfolio_data: PortfolioDelete,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_database)
):
    portfolio = db.query(Portfolio).filter(
        Portfolio.id == portfolio_data.project_id,
        Portfolio.user_id == current_user.id
    ).first()
    
    if not portfolio:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Projeto não encontrado."
        )
    
    db.delete(portfolio)
    db.commit()
    
    return {"message": "Projeto deletado."}

@router.get("/public", response_model=dict)
def get_public_portfolios(
    area: Optional[str] = Query(None),
    db: Session = Depends(get_database)
):
    query = db.query(Portfolio).join(User)
    
    if area and area != 'all':
        query = query.filter(User.area == area)
    
    portfolios = query.all()
    
    portfolio_list = []
    for p in portfolios:
        portfolio_list.append({
            "id": p.id,
            "title": p.title,
            "description": p.description,
            "image": p.image,
            "link": p.link,
            "user_email": p.user.email,
            "user_area": p.user.area.value
        })
    
    return {"portfolios": portfolio_list}
