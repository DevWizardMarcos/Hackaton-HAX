import hashlib
from functools import wraps
from flask import request, jsonify

# Exemplo de senha armazenada como hash SHA256
SENHA_HASH = hashlib.sha256(b"senha_secreta").hexdigest()

def verificar_hash(senha):
    return hashlib.sha256(senha.encode()).hexdigest() == SENHA_HASH

def login_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        senha = request.headers.get('X-Password')
        if not senha or not verificar_hash(senha):
            return jsonify({'error': 'Autorização necessária'}), 401
        return f(*args, **kwargs)
    return decorated_function