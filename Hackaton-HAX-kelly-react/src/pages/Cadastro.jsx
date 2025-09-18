import { Link } from "react-router-dom"

export default function Cadastro() {
  return (
    <div className="cadastro-container">
      <h1>Cadastro</h1>
      <form>
        <input type="text" placeholder="Nome" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Senha" required />
        <button type="submit">Cadastrar</button>
      </form>
      <p>
        Já tem conta? <Link to="/login">Faça login</Link>
      </p>
    </div>
  )
}
