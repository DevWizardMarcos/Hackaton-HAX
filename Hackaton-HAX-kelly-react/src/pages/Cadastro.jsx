import { useState } from "react";
import "../styles/cadastro.css"; // Inclui aqui cadastro.css + cadastroResponsive.css
import logo from "../assets/Imagens/Logo padrão.png";
import olhoAberto from "../assets/Icones/olhoaberto.png";
import olhoFechado from "../assets/Icones/olhofechado.png";
import googleIcon from "../assets/Icones/search.png";
import appleIcon from "../assets/Icones/apple-logo.png";
import cadastroImg from "../assets/Imagens/cadastre-se.png";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");

  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirmar, setMostrarConfirmar] = useState(false);

  const toggleSenha = () => setMostrarSenha((prev) => !prev);
  const toggleConfirmar = () => setMostrarConfirmar((prev) => !prev);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (senha !== confirmarSenha) {
      alert("As senhas não conferem!");
      return;
    }
    console.log({ nome, cpf, email, senha });
  };

  return (
    <>
      {/* HEADER */}
      <header className="logo">
        <a href="/home">
          <img src={logo} alt="Logo Infinity School" />
        </a>
      </header>

      {/* CONTAINER */}
      <div className="container">
        <div
          className="image"
          style={{
            backgroundImage: `url(${cadastroImg})`,
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
        ></div>

        <div className="formulario">
          <h1>Cadastre-se</h1>
          <form onSubmit={handleSubmit}>
            <label htmlFor="nome">Nome Completo</label>
            <input
              id="nome"
              name="nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />

            <label htmlFor="cpf">CPF</label>
            <input
              id="cpf"
              name="cpf"
              type="number"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
              required
            />

            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="senha">Senha</label>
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

            <label htmlFor="confirmarSenha">Confirmar Senha</label>
            <div className="input-olho">
              <input
                id="confirmarSenha"
                name="confirmarSenha"
                type={mostrarConfirmar ? "text" : "password"}
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
                required
              />
              <img
                src={mostrarConfirmar ? olhoAberto : olhoFechado}
                alt={mostrarConfirmar ? "Ocultar senha" : "Mostrar senha"}
                className="olhinho"
                onClick={toggleConfirmar}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") toggleConfirmar();
                }}
                role="button"
                tabIndex={0}
                aria-label={mostrarConfirmar ? "Ocultar senha" : "Mostrar senha"}
                style={{ cursor: "pointer" }}
              />
            </div>

            <div className="btnForm">
              <button type="submit" className="btn-cadastro">
                Cadastre-se
              </button>
            </div>
          </form>

          <div className="separador">
            <span className="ou">ou</span>
          </div>

          <div className="botoes-redes-socias">
            <a href="#">
              <img src={googleIcon} alt="Entrar com Google" />
            </a>
            <a href="#">
              <img src={appleIcon} alt="Entrar com Apple" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
