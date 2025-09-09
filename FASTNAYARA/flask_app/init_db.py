"""
Script para inicializar o banco de dados MySQL
Execute este arquivo antes de rodar a aplicação
"""
import mysql.connector
import os
from dotenv import load_dotenv

# Carregar variáveis de ambiente
load_dotenv(os.path.join(os.path.dirname(os.path.dirname(__file__)), '.env'))

def create_database():
    try:
        # Conectar ao MySQL sem especificar database
        connection = mysql.connector.connect(
            host=os.getenv('MYSQL_HOST', 'localhost'),
            user=os.getenv('MYSQL_USER', 'root'),
            password=os.getenv('MYSQL_PASSWORD', '').replace('%40', '@')  # Decodifica URL encoding
        )
        
        cursor = connection.cursor()
        
        # Criar database se não existir
        database_name = os.getenv('MYSQL_DB', 'portfolio_db')
        cursor.execute(f"CREATE DATABASE IF NOT EXISTS {database_name}")
        
        print(f"✅ Database '{database_name}' criado/verificado com sucesso!")
        
        cursor.close()
        connection.close()
        
    except mysql.connector.Error as error:
        print(f"❌ Erro ao criar database: {error}")
        print("📋 Verifique:")
        print("   - MySQL está rodando")
        print("   - Credenciais no arquivo .env estão corretas")
        print("   - Usuário tem permissões para criar databases")

if __name__ == "__main__":
    create_database()
