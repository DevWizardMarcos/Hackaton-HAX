import os
from dotenv import load_dotenv

# Carregar as variáveis do arquivo .env da pasta pai
load_dotenv(os.path.join(os.path.dirname(os.path.dirname(__file__)), '.env'))

class Config:
    SECRET_KEY = os.getenv('SECRET_KEY', 'supersecretkey')
    JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'jwtsecretkey')

    # Usar SQLite para desenvolvimento local (mais fácil de configurar)
    # Para produção, mude para MySQL
    SQLALCHEMY_DATABASE_URI = os.getenv('DATABASE_URL', 'sqlite:///portfolio.db')
    
    # Configuração MySQL (comentada para debug)
    # SQLALCHEMY_DATABASE_URI = (
    #     f"mysql+pymysql://{os.environ.get('MYSQL_USER')}:"
    #     f"{os.environ.get('MYSQL_PASSWORD')}@{os.environ.get('MYSQL_HOST')}/"
    #     f"{os.environ.get('MYSQL_DB')}"
    # )
    
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # Configuração de e-mail
    MAIL_SERVER = os.getenv('MAIL_SERVER', 'smtp.gmail.com')
    MAIL_PORT = int(os.getenv('MAIL_PORT', 587))
    MAIL_USE_TLS = True
    MAIL_USERNAME = os.getenv('MAIL_USERNAME')
    MAIL_PASSWORD = os.getenv('MAIL_PASSWORD')
