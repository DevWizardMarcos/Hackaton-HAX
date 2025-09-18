// Blog.jsx
import { useEffect } from "react";
import "../styles/blog.css";

export default function Blog() {

  useEffect(() => {
    // ===== Menu hambúrguer =====
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    function openMenu() {
      if (!navToggle || !navMenu) return;
      navToggle.setAttribute('aria-expanded', 'true');
      navToggle.classList.add('active');
      navMenu.classList.add('active');
      document.body.classList.add('menu-open');
      injectMobileLogo();
    }

    function closeMenu() {
      if (!navToggle || !navMenu) return;
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.classList.remove('menu-open');
    }

    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        expanded ? closeMenu() : openMenu();
      });

      navMenu.addEventListener('click', (e) => {
        if (e.target.closest('a') || e.target.closest('.btn') || e.target.closest('.user-btn')) {
          closeMenu();
        }
      });

      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
          closeMenu();
        }
      });
    }

    // ===== Modal Privacidade =====
    const modal = document.getElementById('modalPoliticas');
    const abrirModalBtn = document.getElementById('abrir-modal');
    const fecharModalBtn = document.getElementById('fechar-modal');
    if (modal && abrirModalBtn && fecharModalBtn) {
      abrirModalBtn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.style.display = 'flex';
      });
      fecharModalBtn.addEventListener('click', () => {
        modal.style.display = 'none';
      });
      window.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
      });
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') modal.style.display = 'none';
      });
    }

    // ===== Clonar botões Login / Cadastre-se e ícone usuário para menu mobile =====
    function syncMobileButtons() {
      if (!navMenu) return;
      const headerButtons = document.querySelector('.header-buttons');
      if (!headerButtons) return;
      const existingClones = navMenu.querySelectorAll('.__cloned');
      if (window.innerWidth > 768) {
        if (existingClones.length) existingClones.forEach(c => c.remove());
        const injected = navMenu.querySelector('.mobile-logo-wrapper');
        if (injected) injected.remove();
        return;
      }
      if (existingClones.length) return;
      const originals = headerButtons.querySelectorAll('.btn, .user-btn');
      originals.forEach(el => {
        const clone = el.cloneNode(true);
        clone.classList.add('__cloned');
        navMenu.appendChild(clone);
      });
    }

    function injectMobileLogo() {
      if (window.innerWidth > 768 || !navMenu) return;
      if (navMenu.querySelector('.mobile-logo-wrapper')) return;
      const originalLogo = document.querySelector('.logo img');
      if (!originalLogo) return;
      const wrap = document.createElement('div');
      wrap.className = 'mobile-logo-wrapper';
      const img = originalLogo.cloneNode(true);
      img.removeAttribute('width');
      img.removeAttribute('height');
      wrap.appendChild(img);
      navMenu.prepend(wrap);
    }

    window.addEventListener('resize', syncMobileButtons);
    syncMobileButtons();

  }, []);

  return (
    <>
      <header>
        <div className="header">
          <div className="logo">
            <img src="../Imagens/Logo padrão.png" alt="Logo" />
          </div>

          <nav className="nav-menu" id="nav-menu">
            <a href="../home/home.html">Home</a>
            <a href="../PagExplore/inspire-se.html">Explorar</a>
            <a href="../Blog/blog.html">Blog</a>
          </nav>

          <div className="header-buttons">
            <a href="../Pag_login/login.html" className="btn btn-login">Login</a>
            <a href="../Pag_Cadastro/cadastro.html" className="btn btn-cadastro">Cadastre-se</a>
            <a href="#" className="user-btn" aria-label="Área do usuário">
              <i className="fa-solid fa-user"></i>
            </a>
          </div>

          <button className="nav-toggle" id="nav-toggle" aria-label="Abrir menu" aria-expanded="false">
            <span className="hamburger"></span>
            <span className="hamburger"></span>
            <span className="hamburger"></span>
          </button>
        </div>
      </header>

      <section className="carrossel">
        <h1 className="titulo">Explore Dicas e Tutoriais</h1>
        <p className="paragrafo">
          Tudo o que você precisa saber para criar um portfólio que se destaca.
        </p>
        <a href="#" className="btn-comecar">Começar</a>
      </section>

      <section className="blog-articles">
        <div className="articles-grid">
          {/* Aqui você pode repetir os article-card como no HTML original */}
        </div>
      </section>

      <div id="modalPoliticas" className="modal">
        <div className="modal-content">
          <span className="close" id="fechar-modal">&times;</span>
          {/* Conteúdo do modal igual ao HTML original */}
        </div>
      </div>

      <footer className="footer">
        <div className="footer-content">
          <div className="logo">
            <img src="../Imagens/Logo padrão.png" alt="Logo" />
          </div>
          <div className="footer-links">
            <a href="../home/home.html">Home</a>
            <a href="../PagExplore/inspire-se.html">Explorar</a>
            <a href="../Blog/blog.html">Blog</a>
            <a href="#" id="abrir-modal">Privacidade</a>
          </div>
          <div className="social-media">
            <span>Rede social</span>
            <div className="social-icons">
              <a href="https://www.instagram.com/infinity.school/" className="social-icon" target="_blank">
                <img src="../Icones/instagram.png" alt="Instagram" />
              </a>
              <a href="#" className="social-icon" target="_blank">
                <img src="../Icones/whatsapp.png" alt="Whatsapp" />
              </a>
              <a href="https://www.linkedin.com/company/infinityschool/posts/?feedView=all" className="social-icon" target="_blank">
                <img src="../Icones/linkedin.png" alt="LinkedIn" />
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
