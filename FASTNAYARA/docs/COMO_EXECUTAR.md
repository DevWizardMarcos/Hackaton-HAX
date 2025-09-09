# Guia de Execução do Projeto

## ⚠️ Problema Identificado
O Python 3.13 tem incompatibilidades com algumas versões do FastAPI/Pydantic.

## 🔧 Soluções para Executar:

### **Opção 1: Usar o Flask Original (RECOMENDADO)**
Seu código Flask original já estava funcionando. Para executá-lo:

```bash
# Ativar o ambiente virtual
.venv/Scripts/activate

# Executar a aplicação Flask
python app.py
```

### **Opção 2: FastAPI com Python mais antigo**
Se quiser usar FastAPI, você precisará de Python 3.8-3.11:

1. Instalar Python 3.11
2. Criar novo ambiente virtual
3. Instalar as dependências FastAPI

### **Opção 3: Corrigir FastAPI atual**
Vou criar uma versão ultra-simplificada que pode funcionar:

## 🚀 **Comandos para Executar**

### **PowerShell:**
```powershell
# Ativar ambiente virtual
.\.venv\Scripts\Activate.ps1

# Executar Flask (funcionando)
python app.py

# OU Executar FastAPI (experimental)
python simple_main.py
```

### **CMD/Bash:**
```bash
# Ativar ambiente virtual
.venv/Scripts/activate

# Executar Flask
python app.py

# OU Executar FastAPI
python simple_main.py
```

## 📋 **Status das Versões:**
- ✅ **Flask**: Funcionando perfeitamente
- ❌ **FastAPI**: Incompatível com Python 3.13
- 🔄 **FastAPI Simplificado**: Criando versão experimental

## 🌐 **URLs após executar:**
- Flask: `http://127.0.0.1:5000`
- FastAPI: `http://127.0.0.1:8000`
- Documentação FastAPI: `http://127.0.0.1:8000/docs`
