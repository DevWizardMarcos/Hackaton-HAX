import os
from pydantic import BaseSettings
from dotenv import load_dotenv

# Carregar as variáveis do arquivo .env
load_dotenv()

class Settings(BaseSettings):
    secret_key: str = os.getenv('SECRET_KEY', 'supersecretkey')
    jwt_secret_key: str = os.getenv('JWT_SECRET_KEY', 'jwtsecretkey')
    jwt_algorithm: str = "HS256"
    jwt_access_token_expire_minutes: int = 60

    # Database configuration
    mysql_user: str = os.getenv('MYSQL_USER', '')
    mysql_password: str = os.getenv('MYSQL_PASSWORD', '')
    mysql_host: str = os.getenv('MYSQL_HOST', 'localhost')
    mysql_db: str = os.getenv('MYSQL_DB', '')
    
    @property
    def database_url(self) -> str:
        return f"mysql+pymysql://{self.mysql_user}:{self.mysql_password}@{self.mysql_host}/{self.mysql_db}"
    
    # Email configuration
    mail_server: str = os.getenv('MAIL_SERVER', 'smtp.gmail.com')
    mail_port: int = int(os.getenv('MAIL_PORT', 587))
    mail_use_tls: bool = True
    mail_username: str = os.getenv('MAIL_USERNAME', '')
    mail_password: str = os.getenv('MAIL_PASSWORD', '')

settings = Settings()
