// Inicializar Animaciones AOS
AOS.init({
    duration: 1200,
    easing: 'ease-in-out',
    once: true
});

// Suavizar el desplazamiento de los enlaces del menú
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});