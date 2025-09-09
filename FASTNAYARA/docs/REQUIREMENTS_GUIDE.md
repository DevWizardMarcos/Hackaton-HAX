# 📦 GUIA DO REQUIREMENTS.TXT

## 🔍 O que é o requirements.txt?
O `requirements.txt` é um arquivo que lista todas as bibliotecas Python e suas versões que seu projeto precisa para funcionar.

## 📋 Exemplos de requirements.txt:

### ✅ OPÇÃO 1: Minimal (Só o essencial)
```txt
Flask==3.1.2
Flask-RESTful==0.3.10
Flask-SQLAlchemy==3.1.1
Flask-JWT-Extended==4.7.1
Flask-CORS==6.0.1
python-dotenv==1.1.1
passlib==1.7.4
```

### ✅ OPÇÃO 2: Completo (Com todas as dependências)
```txt
# Core
Flask==3.1.2
Werkzeug==3.1.3

# Extensions
Flask-RESTful==0.3.10
Flask-SQLAlchemy==3.1.1
Flask-JWT-Extended==4.7.1
Flask-Mail==0.10.0
Flask-Migrate==4.1.0
Flask-CORS==6.0.1

# Database
mysql-connector-python==9.4.0
SQLAlchemy==2.0.43

# Security
passlib==1.7.4
cryptography==45.0.7

# Utils
python-dotenv==1.1.1
```

## 🚀 Como usar:

### 1. Instalar dependências de um requirements.txt:
```bash
pip install -r requirements.txt
```

### 2. Gerar um requirements.txt automaticamente:
```bash
# Gera com TODAS as bibliotecas instaladas no ambiente
pip freeze > requirements.txt

# Gera só as bibliotecas do projeto atual (mais limpo)
pip list --local > requirements.txt
```

### 3. Instalar versão específica:
```bash
pip install Flask==3.1.2
```

### 4. Instalar última versão:
```bash
pip install Flask
```

## 📁 Onde colocar:
- Na pasta raiz do projeto
- Mesmo nível que o `app.py`

## 🔧 Comandos úteis:

```bash
# Ver bibliotecas instaladas
pip list

# Ver bibliotecas desatualizadas  
pip list --outdated

# Atualizar biblioteca
pip install --upgrade Flask

# Desinstalar biblioteca
pip uninstall Flask

# Instalar de arquivo específico
pip install -r requirements_minimal.txt
```

## 💡 Dicas:

1. **Use versões específicas** para evitar problemas de compatibilidade
2. **Mantenha organizado** com comentários 
3. **Teste sempre** após atualizar versões
4. **Use ambientes virtuais** para isolar dependências

## 🎯 Para seu projeto Flask:
Use o arquivo `requirements_minimal.txt` que criamos!
