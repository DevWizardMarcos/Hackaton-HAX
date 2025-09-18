import { Link } from "react-router-dom"

export default function RedefinirSenha() {
  return (
    <div className="redefinir-container">
      <h1>Redefinir Senha</h1>
      <form>
        <input type="email" placeholder="Digite seu email" required />
        <button type="submit">Enviar link de redefinição</button>
      </form>
      <p>
        Lembrou da senha? <Link to="/login">Voltar para o login</Link>
      </p>
    </div>
  )
}
