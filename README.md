
# 📂 Portfólio Tech API

API RESTful desenvolvida em **Flask** para gerenciamento de usuários e portfólios, com autenticação JWT, recuperação de senha via e-mail e suporte a múltiplas áreas de atuação (design, marketing e desenvolvimento).  

## 🚀 Tecnologias Utilizadas
- Python 3  
- Flask  
- Flask-RESTful  
- Flask-JWT-Extended  
- Flask-Mail  
- Flask-Migrate  
- Flask-CORS  
- SQLAlchemy  
- MySQL  
- Passlib (bcrypt)  

---

## ⚙️ Configuração do Ambiente

1. Clone o repositório:
   ```bash
   git clone https://github.com/SEU_USUARIO/portfolio-tech-api.git
   cd portfolio-tech-api
   ```

2. Crie e ative um ambiente virtual:
   ```bash
   python -m venv venv
   source venv/bin/activate   # Linux/Mac
   venv\Scripts\activate      # Windows
   ```

3. Instale as dependências:
   ```bash
   pip install -r requirements.txt
   ```

4. Crie um arquivo **.env** com as variáveis de ambiente:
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

5. Execute as migrações para criar as tabelas no banco:
   ```bash
   flask db init
   flask db migrate
   flask db upgrade
   ```

6. Inicie o servidor:
   ```bash
   flask run
   ```

---

## 📌 Endpoints Principais

### 🔑 Autenticação
- `POST /api/auth/register` → Registrar usuário  
- `POST /api/auth/login` → Login e geração de token JWT  
- `POST /api/auth/forgot-password` → Solicitar redefinição de senha (via e-mail)  
- `POST /api/auth/reset-password` → Redefinir senha com token recebido  

### 📁 Portfólio
- `POST /api/portfolio` → Criar novo projeto (JWT obrigatório)  
- `GET /api/portfolio` → Listar projetos do usuário autenticado  
- `DELETE /api/portfolio` → Deletar projeto pelo ID  
- `GET /api/portfolio/public?area=design|marketing|desenvolvimento|all` → Listar portfólios públicos filtrados por área  

---

## 📊 Modelo de Dados

### Usuário (`users`)
- `id`: inteiro, chave primária  
- `email`: string, único  
- `password_hash`: senha criptografada  
- `area`: enum (`design`, `marketing`, `desenvolvimento`)  
- `reset_token`: token para redefinição de senha  
- `reset_token_expiration`: validade do token  

### Portfólio (`portfolios`)
- `id`: inteiro, chave primária  
- `title`: título do projeto  
- `description`: descrição do projeto  
- `image`: URL da imagem do projeto  
- `link`: link externo (opcional)  
- `user_id`: referência ao usuário criador  

---

## ✅ Próximos Passos
- Adicionar testes automatizados (Pytest)  
- Documentar a API com Swagger ou Postman  
- Implementar refresh token JWT  
- Deploy em ambiente de produção (Heroku, Railway, ou VPS)  

---

## 👩‍💻 Autora
Desenvolvido por **[Nayara Ventura](https://github.com/nayvti380)** 🚀  
Estudante de Engenharia de Software • Full Stack & Data Science
