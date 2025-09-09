# Portfolio API - FastAPI Version

Este projeto foi convertido de Flask para FastAPI. Aqui estão as instruções para configurar e executar a nova versão.

## Estrutura de Arquivos

### Arquivos Novos (FastAPI)
- `main.py` - Arquivo principal da aplicação FastAPI
- `fastapi_config.py` - Configurações da aplicação
- `fastapi_models.py` - Modelos de dados SQLAlchemy
- `database.py` - Configuração do banco de dados
- `schemas.py` - Schemas Pydantic para validação
- `auth.py` - Utilitários de autenticação
- `email_utils.py` - Utilitários para envio de email
- `routers/` - Diretório com os roteadores
  - `auth.py` - Rotas de autenticação
  - `portfolio.py` - Rotas de portfólio
- `fastapi_requirements.txt` - Dependências do FastAPI

### Arquivos Originais (Flask) - Podem ser removidos após a migração
- `app.py`
- `config.py`
- `extensions.py`
- `models.py`
- `resources.py`
- `requirements.txt`

## Instalação

1. **Instale as dependências do FastAPI:**
```bash
pip install -r fastapi_requirements.txt
```

2. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env` com as seguintes variáveis:
```
SECRET_KEY=supersecretkey
JWT_SECRET_KEY=jwtsecretkey
MYSQL_USER=seu_usuario_mysql
MYSQL_PASSWORD=sua_senha_mysql
MYSQL_HOST=localhost
MYSQL_DB=nome_do_banco
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=seu_email@gmail.com
MAIL_PASSWORD=sua_senha_email
```

## Execução

Para executar a aplicação FastAPI:

```bash
python main.py
```

Ou usando uvicorn diretamente:

```bash
uvicorn main:app --reload
```

A API estará disponível em: `http://localhost:8000`

## Documentação da API

O FastAPI gera automaticamente documentação interativa:

- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

## Principais Diferenças do Flask

### 1. **Estrutura Assíncrona**
- Todas as operações de banco de dados são assíncronas
- Usa `async/await` para melhor performance

### 2. **Validação Automática**
- Usa Pydantic para validação de dados
- Documentação automática dos schemas

### 3. **Roteadores**
- Organizados em arquivos separados (`routers/`)
- Melhor organização do código

### 4. **Autenticação**
- Usa Bearer tokens em vez de headers customizados
- Sistema de dependências para autenticação

### 5. **Banco de Dados**
- Usa SQLAlchemy assíncrono
- Sessões de banco gerenciadas por dependências

## Endpoints

### Autenticação
- `POST /api/auth/register` - Registrar usuário
- `POST /api/auth/login` - Fazer login
- `POST /api/auth/forgot-password` - Recuperar senha
- `POST /api/auth/reset-password` - Redefinir senha

### Portfólio
- `POST /api/portfolio/` - Criar projeto (autenticado)
- `GET /api/portfolio/` - Listar projetos do usuário (autenticado)
- `DELETE /api/portfolio/` - Deletar projeto (autenticado)
- `GET /api/portfolio/public` - Listar projetos públicos

## Migrações de Banco

As migrações existentes do Flask-Migrate ainda podem ser usadas, mas para novas migrações em FastAPI, recomenda-se usar Alembic diretamente.

## Testando a API

Você pode testar a API usando:
1. A interface Swagger em `http://localhost:8000/docs`
2. Curl ou Postman
3. O frontend React existente (se houver)

### Exemplo de uso com curl:

```bash
# Registrar usuário
curl -X POST "http://localhost:8000/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@example.com",
    "password": "senha123",
    "area": "desenvolvimento"
  }'

# Fazer login
curl -X POST "http://localhost:8000/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@example.com",
    "password": "senha123"
  }'
```

## Performance

FastAPI oferece melhor performance que Flask devido a:
- Arquitetura assíncrona
- Validação automática mais eficiente
- Menor overhead de framework
