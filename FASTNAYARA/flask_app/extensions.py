from flask_jwt_extended import JWTManager
from flask_mail import Mail
from flask_mysqldb import MySQL
from flask_migrate import Migrate
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

jwt = JWTManager()
mail = Mail()
mysql = MySQL()
migrate = Migrate()
db = SQLAlchemy()
cors = CORS()