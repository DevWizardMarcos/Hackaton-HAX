document.addEventListener('DOMContentLoaded', () => {

    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const headerButtons = document.querySelector('.header-buttons');
    const headerContainer = document.querySelector('header .container');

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

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    const revealElements = document.querySelectorAll('.access-area, .possibilities, .feedbacks');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    revealElements.forEach(element => {
        element.classList.add('reveal');
        revealObserver.observe(element);
    });

    const accessBoxes = document.querySelectorAll('.access-box');
    accessBoxes.forEach(box => {
        box.addEventListener('mousemove', (e) => {
            const { left, top, width, height } = box.getBoundingClientRect();
            const x = e.clientX - left;
            const y = e.clientY - top;
            const rotateX = ((y / height) - 0.5) * -20;
            const rotateY = ((x / width) - 0.5) * 20;
            box.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });
        box.addEventListener('mouseleave', () => {
            box.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });

    manageHeaderButtons();
    window.addEventListener('resize', manageHeaderButtons);
});