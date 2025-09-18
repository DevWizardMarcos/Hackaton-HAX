import { Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import Sobre from "./pages/Sobre"
import Login from "./pages/Login"
import Cadastro from "./pages/Cadastro"
import RedefinirSenha from "./pages/RedefinirSenha"
import Header from "./components/Header"
import Footer from "./components/Footer"

export default function App() {
  return (
    <div>
      <Header />

      <nav style={{ margin: "20px" }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/sobre">Sobre</Link> |{" "}
        <Link to="/login">Login</Link> |{" "}
        <Link to="/cadastro">Cadastro</Link> |{" "}
        <Link to="/redefinir-senha">Redefinir Senha</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/redefinir-senha" element={<RedefinirSenha />} />
      </Routes>

      <Footer />
    </div>
  )
}
