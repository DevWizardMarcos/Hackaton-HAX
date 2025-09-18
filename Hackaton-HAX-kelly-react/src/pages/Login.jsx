import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="login-container">
      <h1>Login</h1>
      <form>
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Senha" required />
        <button type="submit">Entrar</button>
      </form>
      <p>
        Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
      </p>
      <p>
        Esqueceu a senha? <Link to="/redefinir-senha">Clique aqui</Link>
      </p>
    </div>
  );
}

export default Login;
