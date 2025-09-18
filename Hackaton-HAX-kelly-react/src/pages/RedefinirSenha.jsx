import React from "react";
import "../styles/senha"; // importa o CSS original

const RedefinirSenha = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Email enviado!"); 
  };

  return (
    <div>
      <header>
        <div className="logo-in">
          <a href="/home">
            <img
              src={require("../Imagens/Logo padrão.png")}
              alt="logo-infinity"
              className="logo-in"
            />
          </a>
        </div>
      </header>

      <div className="container">
        <div className="imagem"></div>

        <div className="formulario">
          <form onSubmit={handleSubmit}>
            <h1>Redefinir Senha</h1>
            <h3 className="frase">Entre com seu email para redefinir:</h3>

            <label htmlFor="email">Endereço de email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Digite seu email"
              required
            />

            <button type="submit" className="enviar-btn">
              Enviar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RedefinirSenha;
