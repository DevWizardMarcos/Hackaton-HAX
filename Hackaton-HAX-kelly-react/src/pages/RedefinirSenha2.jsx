import React, { useState } from "react";
import "../styles/senha2";

// Importando imagens
import logo from "../assets/Logo.png";
import olhoFechado from "../assets/olhofechado.png";
import olhoAberto from "../assets/olhoaberto.png";
import ilustração from "../assets/redefinir_senha.png";

const RedefinirSenha = () => {
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirm, setMostrarConfirm] = useState(false);

  return (
    <div className="redefinir-senha-page">
      <header>
        <div className="logo-in">
          <a href="/home">
            <img src={logo} alt="logo-infinity" className="logo-in" />
          </a>
        </div>
      </header>

      <div className="container">
        <div className="imagem">
          <img src={ilustração} alt="Ilustração de um cadeado e chave" />
        </div>

        <div className="formulario">
          <form>
            <h1>Redefinir Senha</h1>

            <label htmlFor="senha">Senha</label>
            <div className="input-olho">
              <input
                id="senha"
                name="senha"
                type={mostrarSenha ? "text" : "password"}
              />
              <img
                src={mostrarSenha ? olhoAberto : olhoFechado}
                alt="Mostrar senha"
                className="olhinho"
                onClick={() => setMostrarSenha(!mostrarSenha)}
              />
            </div>

            <label htmlFor="confirmarSenha">Confirmar Senha</label>
            <div className="input-olho">
              <input
                id="confirmarSenha"
                name="confirmarSenha"
                type={mostrarConfirm ? "text" : "password"}
              />
              <img
                src={mostrarConfirm ? olhoAberto : olhoFechado}
                alt="Mostrar senha"
                className="olhinho"
                onClick={() => setMostrarConfirm(!mostrarConfirm)}
              />
            </div>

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
