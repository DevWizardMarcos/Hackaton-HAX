
# 📂 Portfólio Tech API

API RESTful para gerenciamento de usuários e portfólios, com autenticação JWT, recuperação de senha via e-mail e suporte a múltiplas áreas de atuação (design, marketing e desenvolvimento).

> **Status do Projeto:** ✅ **Flask funcionando** | ⚠️ **FastAPI em desenvolvimento**

## �️ Estrutura do Projeto

```
📦 hack/
├── 📁 flask_app/          # Aplicação Flask (FUNCIONANDO)
│   ├── app.py             # Arquivo principal
│   ├── config.py          # Configurações
│   ├── models.py          # Modelos de dados
│   ├── resources.py       # Recursos da API
│   ├── extensions.py      # Extensões Flask
│   └── requirements.txt   # Dependências Flask
├── 📁 fastapi_app/        # Aplicação FastAPI (EM DESENVOLVIMENTO)
│   ├── main.py            # Arquivo principal FastAPI
│   ├── config.py          # Configurações FastAPI
│   ├── models.py          # Modelos SQLAlchemy
│   ├── schemas.py         # Schemas Pydantic
│   ├── database.py        # Configuração do DB
│   ├── auth.py            # Sistema de autenticação
│   ├── routers/           # Roteadores da API
│   └── requirements.txt   # Dependências FastAPI
├── 📁 docs/               # Documentação
│   ├── README_FastAPI.md
│   ├── MIGRATION_GUIDE.md
│   └── COMO_EXECUTAR.md
├── 📁 migrations/         # Migrações do banco
└── 📁 .venv/             # Ambiente virtual
```

## 🚀 Como Executar o Projeto

### 🔧 Pré-requisitos
- Python 3.8+ 
- MySQL Server
- Conta de email (Gmail recomendado)

### ⚡ Execução Rápida (Flask)

1. **Clone e navegue para o projeto:**
   ```bash
   git clone <seu-repositorio>
   cd hack
   ```

2. **Ative o ambiente virtual:**
   ```powershell
   # PowerShell
   .\.venv\Scripts\Activate.ps1
   
   # CMD/Bash
   .venv\Scripts\activate
   ```

3. **Execute a aplicação Flask:**
   ```bash
   cd flask_app
   python app.py
   ```

4. **Acesse a aplicação:**
   - 🌐 **URL:** `http://127.0.0.1:5000`
   - 📡 **API Base:** `http://127.0.0.1:5000/api/`

### ⚙️ Configuração Completa

1. **Instale dependências (se necessário):**
   ```bash
   cd flask_app
   pip install -r requirements.txt
   ```

2. **Configure o arquivo .env:**
   ```env
   SECRET_KEY=suachavesecreta
   JWT_SECRET_KEY=suachavesecretajwt
   
   MYSQL_USER=seu_usuario
   MYSQL_PASSWORD=sua_senha
   MYSQL_HOST=localhost
   MYSQL_DB=portfolio_db
   
   MAIL_SERVER=smtp.gmail.com
   MAIL_PORT=587
   MAIL_USERNAME=seu_email@gmail.com
   MAIL_PASSWORD=sua_senha_email
   ```

3. **Configure o banco de dados:**
   ```bash
   # Execute as migrações (da pasta raiz)
   cd ../
   flask db init      # Apenas na primeira vez
   flask db migrate
   flask db upgrade
   ```

## 📌 Endpoints da API

### 🔑 Autenticação
| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|-------------|
| `POST` | `/api/auth/register` | Registrar novo usuário | ❌ |
| `POST` | `/api/auth/login` | Login e geração de token JWT | ❌ |
| `POST` | `/api/auth/forgot-password` | Solicitar redefinição de senha | ❌ |
| `POST` | `/api/auth/reset-password` | Redefinir senha com token | ❌ |

### 📁 Portfólio
| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|-------------|
| `POST` | `/api/portfolio` | Criar novo projeto | ✅ JWT |
| `GET` | `/api/portfolio` | Listar projetos do usuário | ✅ JWT |
| `DELETE` | `/api/portfolio` | Deletar projeto | ✅ JWT |
| `GET` | `/api/portfolio/public` | Portfólios públicos | ❌ |

### 🧪 Testando a API

**Exemplo - Registrar usuário:**
```bash
curl -X POST http://127.0.0.1:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@example.com",
    "password": "senha123",
    "area": "desenvolvimento"
  }'
```

**Exemplo - Login:**
```bash
curl -X POST http://127.0.0.1:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@example.com",
    "password": "senha123"
  }'
```

## 🚀 Tecnologias Utilizadas

### Flask App (Estável)
- **Framework:** Flask + Flask-RESTful
- **Autenticação:** Flask-JWT-Extended
- **Banco:** SQLAlchemy + MySQL
- **Email:** Flask-Mail
- **CORS:** Flask-CORS

### FastAPI App (Em Desenvolvimento)
- **Framework:** FastAPI
- **Validação:** Pydantic
- **Banco:** SQLAlchemy Async
- **Autenticação:** python-jose

## 📊 Modelo de Dados

### Usuário (`users`)
```sql
id: INTEGER (PK)
email: VARCHAR(120) UNIQUE
password_hash: VARCHAR(128)
area: ENUM('design', 'marketing', 'desenvolvimento')
reset_token: VARCHAR(128)
reset_token_expiration: DATETIME
```

### Portfólio (`portfolios`)
```sql
id: INTEGER (PK)
title: VARCHAR(150)
description: TEXT
image: VARCHAR(255)
link: VARCHAR(255) NULLABLE
user_id: INTEGER (FK -> users.id)
```

## 🛠️ Solução de Problemas

### ❌ Problema: "Module not found"
```bash
# Certifique-se que está no ambiente virtual
.\.venv\Scripts\Activate.ps1

# Reinstale as dependências
cd flask_app
pip install -r requirements.txt
```

### ❌ Problema: Erro de conexão com MySQL
1. Verifique se o MySQL está rodando
2. Confirme as credenciais no arquivo `.env`
3. Crie o banco de dados: `CREATE DATABASE portfolio_db;`

### ❌ Problema: FastAPI não funciona
- **Causa:** Python 3.13 tem incompatibilidades
- **Solução:** Use Python 3.8-3.11 ou mantenha o Flask

## ✅ Próximos Passos
- [x] ✅ Implementar API Flask completa
- [x] ✅ Sistema de autenticação JWT
- [x] ✅ Recuperação de senha por email
- [ ] 🔄 Finalizar migração para FastAPI
- [ ] 📝 Testes automatizados
- [ ] 🚀 Deploy em produção

## 👩‍💻 Desenvolvimento

**Desenvolvido por:** [Nayara Ventura](https://github.com/nayv380)  
**Stack:** Full Stack & Data Science  
**Status:** 🔄 Em desenvolvimento ativo

---

## 📚 Documentação Adicional

- 📖 [Guia FastAPI](docs/README_FastAPI.md)
- 🔄 [Guia de Migração](docs/MIGRATION_GUIDE.md)
- ⚡ [Como Executar](docs/COMO_EXECUTAR.md)
