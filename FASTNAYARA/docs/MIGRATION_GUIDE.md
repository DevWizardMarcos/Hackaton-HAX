# Script de migração - Como migrar do Flask para FastAPI

## Passos para migração completa:

### 1. Instalar dependências FastAPI
```bash
pip install -r fastapi_requirements.txt
```

### 2. Testar a aplicação FastAPI
```bash
python main.py
```

### 3. Verificar se todos os endpoints funcionam
- Acesse http://localhost:8000/docs para testar a API
- Teste registro, login, e operações de portfólio

### 4. Após confirmar que tudo funciona, remover arquivos Flask
```bash
# Opcional: fazer backup primeiro
mkdir flask_backup
mv app.py config.py extensions.py models.py resources.py requirements.txt flask_backup/

# Ou simplesmente delete os arquivos
rm app.py config.py extensions.py models.py resources.py requirements.txt
```

### 5. Renomear arquivos FastAPI para os nomes padrão
```bash
mv fastapi_config.py config.py
mv fastapi_models.py models.py
mv fastapi_requirements.txt requirements.txt
```

### 6. Atualizar imports nos arquivos se necessário
Após renomear, você precisará atualizar as importações nos arquivos que referenciam os arquivos renomeados.

## Principais mudanças no código:

### Flask → FastAPI
- `from flask import Flask` → `from fastapi import FastAPI`
- `@app.route()` → `@router.get()` / `@router.post()`
- `request.get_json()` → parâmetros do endpoint
- `return {'message': '...'}` → `return Message(message='...')`

### Autenticação
- Flask-JWT-Extended → python-jose
- `@jwt_required()` → `current_user: User = Depends(get_current_user)`
- Headers customizados → Bearer tokens

### Banco de dados
- SQLAlchemy síncrono → SQLAlchemy assíncrono
- `db.session.add()` → `db.add()` + `await db.commit()`
- `Model.query.filter()` → `await db.execute(select(Model).where())`
