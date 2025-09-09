from flask import Flask, request, jsonify
from auth_middleware import login_required

app = Flask(__name__)

@app.route('/rota-protegida', methods=['GET'])
@login_required
def rota_protegida():
    return jsonify({'mensagem': 'Acesso autorizado'})

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    senha = data.get('senha')
    # Aqui você pode usar hash para verificar a senha
    # Retorne um token ou mensagem de sucesso
    return jsonify({'mensagem': 'Login realizado'})

if __name__ == '__main__':
    app.run(debug=True)