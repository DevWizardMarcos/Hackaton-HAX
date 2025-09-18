import { useState } from "react";
import "../styles/login.css"; // Inclua login.css + responsivo
import logo from "../assets/Imagens/Logo padrão.png";
import olhoAberto from "../assets/Icones/olhoaberto.png";
import olhoFechado from "../assets/Icones/olhofechado.png";
import googleIcon from "../assets/Icones/search.png";
import appleIcon from "../assets/Icones/apple-logo.png";
import loginImg from "../assets/Imagens/login.png";

export default function Login() {
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const toggleSenha = () => setMostrarSenha(prev => !prev);

  // Máscara CPF/CNPJ
  const handleCpfChange = (e) => {
    let valor = e.target.value.replace(/\D/g, "");
    if (valor.length <= 11) { // CPF
      valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
      valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
      valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    } else { // CNPJ
      valor = valor.replace(/^(\d{2})(\d)/, "$1.$2");
      valor = valor.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
      valor = valor.replace(/\.(\d{3})(\d)/, ".$1/$2");
      valor = valor.replace(/(\d{4})(\d)/, "$1-$2");
    }
    setCpf(valor);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ cpf, senha });
  };

  return (
    <>
      {/* HEADER */}
      <header className="logo">
        <a href="/home">
          <img src={logo} alt="Logo Infinity School" className="logo-in" />
        </a>
      </header>

      {/* CONTAINER */}
      <div className="container">
        <div
          className="image"
          style={{
            display: "none", // opcional, se quiser esconder
            backgroundImage: `url(${loginImg})`,
            backgroundPosition: "left center",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover"
          }}
        ></div>

        <div className="formulario">
          <div className="titulo-form">
            <h1>Conecte-se</h1>
          </div>

          <form onSubmit={handleSubmit}>
            <label htmlFor="cpf" className="label">Login (CPF/CNPJ)</label>
            <input
              id="cpf"
              name="cpf"
              type="tel"
              value={cpf}
              onChange={handleCpfChange}
              maxLength={18}
              placeholder=""
              required
            />

            <label htmlFor="senha" className="label">Senha</label>
            <div className="input-olho">
              <input
                id="senha"
                name="senha"
                type={mostrarSenha ? "text" : "password"}
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />
              <img
                src={mostrarSenha ? olhoAberto : olhoFechado}
                alt={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                className="olhinho"
                onClick={toggleSenha}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") toggleSenha();
                }}
                role="button"
                tabIndex={0}
                aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                style={{ cursor: "pointer" }}
              />
            </div>

            <div className="option-links">
              <a href="/Esqueci_Senha2/senha2.html">Esqueceu a senha?</a>
              <a href="/Pag_Cadastro/cadastro.html">Cadastre-se</a>
            </div>

            <div className="btnForm">
              <button type="submit" className="btn-login">Login</button>
            </div>
          </form>

          <div className="separador">
            <span className="ou">ou</span>
          </div>

          <div className="botoes-redes-socias">
            <a href="#" className="google">
              <img src={googleIcon} alt="Entrar com Google" />
            </a>
            <a href="#" className="appel">
              <img src={appleIcon} alt="Entrar com Apple" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
