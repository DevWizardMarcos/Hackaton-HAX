from flask import Flask
from flask_restful import Api
from config import Config
from extensions import db, jwt, mail, migrate, cors
from resources import (RegisterResource, LoginResource, PortfolioResource,
                       PublicPortfoliosResource, ForgotPasswordResource, ResetPasswordResource)

app = Flask(__name__)
app.config.from_object(Config)

db.init_app(app)
jwt.init_app(app)
mail.init_app(app)
migrate.init_app(app, db)
cors.init_app(app)

api = Api(app)

api.add_resource(RegisterResource, '/api/auth/register')
api.add_resource(LoginResource, '/api/auth/login')
api.add_resource(ForgotPasswordResource, '/api/auth/forgot-password')
api.add_resource(ResetPasswordResource, '/api/auth/reset-password')

api.add_resource(PortfolioResource, '/api/portfolio')
api.add_resource(PublicPortfoliosResource, '/api/portfolio/public')

@app.route('/')
def home():
    return "Servidor rodando com sucesso!"

if __name__ == '__main__':
    app.run(debug=True)