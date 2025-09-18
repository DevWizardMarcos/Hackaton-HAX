import { useState, useEffect } from "react";
import "../styles/blog.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Fecha menu se redimensionar para desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header>
      <div className="header">
        <div className="logo">
          <img src={require("../assets/Imagens/Logo padrão.png")} alt="Logo" />
        </div>

        <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>
          <a href="/home">Home</a>
          <a href="/inspire-se">Explorar</a>
          <a href="/blog">Blog</a>

          {/* Botões clonados para mobile */}
          <div className="mobile-buttons">
            <a href="/login" className="btn btn-login">Login</a>
            <a href="/cadastro" className="btn btn-cadastro">Cadastre-se</a>
            <a href="#" className="user-btn" aria-label="Área do usuário">
              <i className="fa-solid fa-user"></i>
            </a>
          </div>
        </nav>

        <div className="header-buttons">
          <a href="/login" className="btn btn-login">Login</a>
          <a href="/cadastro" className="btn btn-cadastro">Cadastre-se</a>
          <a href="#" className="user-btn" aria-label="Área do usuário">
            <i className="fa-solid fa-user"></i>
          </a>
        </div>

        <button
          className="nav-toggle"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="hamburger"></span>
          <span className="hamburger"></span>
          <span className="hamburger"></span>
        </button>
      </div>
    </header>
  );
}
