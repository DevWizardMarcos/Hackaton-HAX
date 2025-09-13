document.addEventListener('DOMContentLoaded', () => {

    // --- ELEMENTOS DO CABEÇALHO ---
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const headerButtons = document.querySelector('.header-buttons');
    const headerContainer = document.querySelector('header .container');

    // --- FUNÇÃO PARA MOVER OS BOTÕES (LOGIN/CADASTRO) PARA O MENU MOBILE ---
    function manageHeaderButtons() {
        if (window.innerWidth <= 768) {
            if (!navMenu.contains(headerButtons)) {
                navMenu.appendChild(headerButtons);
            }
        } else {
            if (!headerContainer.contains(headerButtons)) {
                headerContainer.insertBefore(headerButtons, navToggle);
            }
        }
    }

    // --- FUNCIONALIDADE 1: MENU RESPONSIVO (HAMBURGER) ---
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // --- FUNCIONALIDADE 2: ANIMAÇÃO DE ROLAGEM (SCROLL REVEAL) ---
    // Seleciona as novas seções para animar
    const revealElements = document.querySelectorAll('.video-section, .tendencias, .feedbacks');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(element => {
        element.classList.add('reveal');
        revealObserver.observe(element);
    });


    // --- INICIALIZAÇÃO E MONITORAMENTO DO MENU MOBILE ---
    manageHeaderButtons();
    window.addEventListener('resize', manageHeaderButtons);

});