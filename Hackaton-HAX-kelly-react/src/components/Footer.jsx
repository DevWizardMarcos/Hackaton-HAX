import { useState } from "react";
import "../styles/blog.css";

export default function Footer() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      {/* Modal de Privacidade */}
      {modalOpen && (
        <div className="modal" onClick={() => setModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close" onClick={() => setModalOpen(false)}>&times;</span>
            <h2>Política de Privacidade</h2>
            <p>
              Todas as suas informações pessoais recolhidas serão usadas para ajudar a tornar a sua visita no nosso site mais produtiva e agradável. Todas as informações pessoais serão tratadas de acordo com a Lei de Proteção de Dados.
            </p>
            <p>Conteúdo adicional do modal...</p>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="footer-content">
          <div className="logo">
            <img src={require("../assets/Imagens/Logo padrão.png")} alt="Logo" />
          </div>
          <div className="footer-links">
            <a href="/home">Home</a>
            <a href="/inspire-se">Explorar</a>
            <a href="/blog">Blog</a>
            <a href="#" onClick={() => setModalOpen(true)}>Privacidade</a>
          </div>
          <div className="social-media">
            <span>Rede social</span>
            <div className="social-icons">
              <a href="https://www.instagram.com/infinity.school/" target="_blank" rel="noreferrer" className="social-icon">
                <img src={require("../assets/icones/instagram.png")} alt="Instagram" />
              </a>
              <a href="#" className="social-icon">
                <img src={require("../assets/icones/whatsapp.png")} alt="Whatsapp" />
              </a>
              <a href="https://www.linkedin.com/company/infinityschool/posts/?feedView=all" target="_blank" rel="noreferrer" className="social-icon">
                <img src={require("../assets/icones/linkedin.png")} alt="LinkedIn" />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Infinity School. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  );
}
