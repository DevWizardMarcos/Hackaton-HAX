import { Link } from "react-router-dom"

export default function Footer() {
  return (
    <footer style={{ background: "rgba(245, 1, 1, 1)", color: "white", padding: "15px", marginTop: "20px" }}>
      <p>© 2025 - Meu Projeto React</p>
      
      <nav style={{ marginTop: "10px" }}>
        <Link to="/" style={{ color: "white", marginRight: "15px" }}>Home</Link>
        <Link to="/sobre" style={{ color: "white", marginRight: "15px" }}>Sobre</Link>
        <Link to="/login" style={{ color: "white", marginRight: "15px" }}>Login</Link>
        <Link to="/cadastro" style={{ color: "white", marginRight: "15px" }}>Cadastro</Link>
        <Link to="/redefinir-senha" style={{ color: "white" }}>Redefinir Senha</Link>
      </nav>
    </footer>
  )
}
