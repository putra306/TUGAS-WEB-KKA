AOS.init({
    duration: 1000,
    once: true,
});

const typed = new Typed('#typed', {
    strings: [
        'Efektif.',
        'Modern.',
        'Canggih.',
        'Mudah.'
    ],
    typeSpeed: 80,
    backSpeed: 50,
    loop: true,
    backDelay: 1500
});

window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-xl', 'py-3');
        navbar.classList.remove('py-4');
    } else {
        navbar.classList.remove('shadow-xl', 'py-3');
        navbar.classList.add('py-4');
    }
});