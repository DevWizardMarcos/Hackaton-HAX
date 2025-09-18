import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import RedefinirSenha from "./pages/RedefinirSenha";
import RedefinirSenha2 from "./pages/RedefinirSenha2";
import Blog from "./pages/Blog";
import EmailEnviado from "./pages/EmailEnviado";
import PageExplore from "./pages/PageExplore"; 
import Portfolio from "./pages/Portfolio"; 
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div>
      <Header />

      {/* Menu de navegação secundário */}
      <nav style={{ margin: "20px" }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/sobre">Sobre</Link> |{" "}
        <Link to="/explore">Explorar</Link> |{" "}
        <Link to="/login">Login</Link> |{" "}
        <Link to="/cadastro">Cadastro</Link> |{" "}
        <Link to="/redefinir-senha">Redefinir Senha</Link> |{" "}
        <Link to="/redefinir-senha-2">Redefinir Senha 2</Link> |{" "}
        <Link to="/blog">Blog</Link> |{" "}
        <Link to="/email-enviado">Email Enviado</Link> |{" "}
        <Link to="/portfolio">Portfolio</Link>
      </nav>

      {/* Rotas principais */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/explore" element={<PageExplore />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/redefinir-senha" element={<RedefinirSenha />} />
        <Route path="/redefinir-senha-2" element={<RedefinirSenha2 />} />
        <Route path="/blog" element={<Blog />} /> 
        <Route path="/email-enviado" element={<EmailEnviado />} />
        <Route path="/portfolio" element={<Portfolio />} /> {}
      </Routes>

      <Footer />
    </div>
  );
}
