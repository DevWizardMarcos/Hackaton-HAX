from flask import request, jsonify
from flask_restful import Resource
from models import User, Portfolio
from extensions import db, jwt, mail
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from datetime import datetime, timedelta
import secrets
from flask_mail import Message
from config import Config

class RegisterResource(Resource):
    def post(self):
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')
        area = data.get('area')

        if not email or not password or not area:
            return {'message': 'Email, senha e área são obrigatórios.'}, 400

        if User.query.filter_by(email=email).first():
            return {'message': 'Email já registrado.'}, 400

        user = User(email=email, area=area)
        user.set_password(password)
        db.session.add(user)
        db.session.commit()
        return {'message': 'Usuário registrado com sucesso.'}, 201

class LoginResource(Resource):
    def post(self):
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')

        user = User.query.filter_by(email=email).first()
        if not user or not user.check_password(password):
            return {'message': 'Credenciais inválidas.'}, 401

        access_token = create_access_token(identity=user.id, expires_delta=timedelta(hours=1))
        return {'access_token': access_token, 'email': user.email, 'area': user.area}

class PortfolioResource(Resource):
    @jwt_required()
    def post(self):
        user_id = get_jwt_identity()
        data = request.get_json()
        title = data.get('title')
        description = data.get('description')
        image = data.get('image')
        link = data.get('link')

        if not title or not description or not image:
            return {'message': 'Título, descrição e imagem são obrigatórios.'}, 400

        portfolio = Portfolio(title=title, description=description, image=image, link=link, user_id=user_id)
        db.session.add(portfolio)
        db.session.commit()
        return {'message': 'Projeto adicionado ao portfólio.'}, 201

    @jwt_required()
    def get(self):
        user_id = get_jwt_identity()
        portfolios = Portfolio.query.filter_by(user_id=user_id).all()
        result = []
        for p in portfolios:
            result.append({
                'id': p.id,
                'title': p.title,
                'description': p.description,
                'image': p.image,
                'link': p.link
            })
        return {'portfolios': result}

    @jwt_required()
    def delete(self):
        user_id = get_jwt_identity()
        data = request.get_json()
        project_id = data.get('project_id')
        portfolio = Portfolio.query.filter_by(id=project_id, user_id=user_id).first()
        if not portfolio:
            return {'message': 'Projeto não encontrado.'}, 404
        db.session.delete(portfolio)
        db.session.commit()
        return {'message': 'Projeto deletado.'}

class PublicPortfoliosResource(Resource):
    def get(self):
        area = request.args.get('area')
        query = Portfolio.query.join(User)
        if area and area != 'all':
            query = query.filter(User.area == area)
        portfolios = query.all()
        result = []
        for p in portfolios:
            result.append({
                'id': p.id,
                'title': p.title,
                'description': p.description,
                'image': p.image,
                'link': p.link,
                'user_email': p.user.email,
                'user_area': p.user.area
            })
        return {'portfolios': result}

class ForgotPasswordResource(Resource):
    def post(self):
        data = request.get_json()
        email = data.get('email')
        user = User.query.filter_by(email=email).first()
        if not user:
            return {'message': 'Email não encontrado.'}, 404

        token = secrets.token_urlsafe(32)
        user.reset_token = token
        user.reset_token_expiration = datetime.utcnow() + timedelta(minutes=15)
        db.session.commit()

        msg = Message('Recuperação de Senha - Portfólio Tech',
                      sender=Config.MAIL_USERNAME,
                      recipients=[email])
        reset_link = f"http://localhost:3000/reset-password?token={token}"
        msg.body = f"Use este link para redefinir sua senha (válido por 15 minutos): {reset_link}"
        mail.send(msg)

        return {'message': 'Email de recuperação enviado.'}

class ResetPasswordResource(Resource):
    def post(self):
        data = request.get_json()
        token = data.get('token')
        new_password = data.get('new_password')

        user = User.query.filter_by(reset_token=token).first()
        if not user or user.reset_token_expiration < datetime.utcnow():
            return {'message': 'Token inválido ou expirado.'}, 400

        user.set_password(new_password)
        user.reset_token = None
        user.reset_token_expiration = None
        db.session.commit()
        return {'message': 'Senha redefinida com sucesso.'}