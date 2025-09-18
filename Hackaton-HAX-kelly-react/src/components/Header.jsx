import { Link } from "react-router-dom"

export default function Header() {
  return (
    <header style={{ background: "rgba(245, 11, 11, 1)", color: "white", padding: "15px" }}>
      <h1>Meu Projeto React</h1>
      <nav style={{ marginTop: "10px" }}>
        <Link to="/" style={{ color: "white", marginRight: "15px" }}>Home</Link>
        <Link to="/sobre" style={{ color: "white", marginRight: "15px" }}>Sobre</Link>
        <Link to="/login" style={{ color: "white", marginRight: "15px" }}>Login</Link>
        <Link to="/cadastro" style={{ color: "white", marginRight: "15px" }}>Cadastro</Link>
        <Link to="/redefinir-senha" style={{ color: "white" }}>Redefinir Senha</Link>
      </nav>
    </header>
  )
}
