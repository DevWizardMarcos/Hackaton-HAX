import React from "react";
import "./enviado.css"; // importa do CSS original
import { useNavigate } from "react-router-dom"; // caso eu queira redirecionar ao clicar no OK

const EmailEnviado = () => {
  const navigate = useNavigate(); // hook para navegação no React Router

  const handleOkClick = () => {
    navigate("/home"); // redireciona para a rota "/home" ao clicar no botão
  };

  return (
    <div>
      <header>
        <div className="logo-in">
          <a href="/home">
            <img
              src="../Imagens/Logo padrão.png"
              alt="logo-infinity"
              className="logo-in"
            />
          </a>
        </div>
      </header>

      <div className="texto">
        <h1>Email enviado com sucesso!</h1>
        <br />
        <h2 className="acesse">
          Acesse sua caixa de email para realizar a
          <br /> redefinição de senha.
        </h2>
        <br />
        <br />
        <button className="ok-btn" onClick={handleOkClick}>
          OK
        </button>
      </div>
    </div>
  );
};

export default EmailEnviado;
