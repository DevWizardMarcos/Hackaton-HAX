from flask import Flask
from flask_restful import Api
from config_sqlite import Config  # Usando config com SQLite
from extensions import db, jwt, mail, migrate, cors
from resources import (RegisterResource, LoginResource, PortfolioResource,
                       PublicPortfoliosResource, ForgotPasswordResource, ResetPasswordResource)

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Inicializar extensões
    db.init_app(app)
    jwt.init_app(app)
    mail.init_app(app)
    migrate.init_app(app, db)
    cors.init_app(app)

    # Criar tabelas se não existirem
    with app.app_context():
        db.create_all()

    # Configurar API
    api = Api(app)
    
    api.add_resource(RegisterResource, '/api/auth/register')
    api.add_resource(LoginResource, '/api/auth/login')
    api.add_resource(ForgotPasswordResource, '/api/auth/forgot-password')
    api.add_resource(ResetPasswordResource, '/api/auth/reset-password')

    api.add_resource(PortfolioResource, '/api/portfolio')
    api.add_resource(PublicPortfoliosResource, '/api/portfolio/public')

    @app.route('/')
    def home():
        return {"message": "🚀 Servidor Flask rodando com sucesso!", "status": "OK"}

    @app.route('/health')
    def health():
        return {"status": "healthy", "database": "sqlite"}

    return app

if __name__ == '__main__':
    app = create_app()
    print("🚀 Iniciando servidor Flask...")
    print("📍 URL: http://127.0.0.1:5000")
    print("📍 API: http://127.0.0.1:5000/api/")
    print("📍 Health: http://127.0.0.1:5000/health")
    app.run(debug=True, host='127.0.0.1', port=5000)
