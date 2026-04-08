// Mudar para o modo Light/Dark
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

themeBtn.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const icon = themeBtn.querySelector('i');
    if(body.classList.contains('light-mode')) {
        icon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
    } else {
        icon.classList.replace('bi-sun-fill', 'bi-moon-stars-fill');
    }
});

// Modo Carrossel do meu portfolio
let slideIndex = 0;
const slides = document.querySelectorAll('.carousel-item');
const track = document.getElementById('carousel-inner');
const dots = document.querySelectorAll('.dot');

function moveSlide(n) {
    slideIndex += n;
    if (slideIndex >= slides.length) slideIndex = 0;
    if (slideIndex < 0) slideIndex = slides.length - 1;
    updateCarousel();
}

function currentSlide(n) {
    slideIndex = n;
    updateCarousel();
}

function updateCarousel() {
    track.style.transform = `translateX(-${slideIndex * 100}%)`;
    dots.forEach(dot => dot.classList.remove('active'));
    dots[slideIndex].classList.add('active');
}


setInterval(() => moveSlide(1), 5000);

// A Validação do Formulário do meu port
document.getElementById('form-contato').addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;
    
    // Limpar erros
    document.querySelectorAll('.error-msg').forEach(el => el.style.display = 'none');
    document.querySelectorAll('input, textarea').forEach(el => el.classList.remove('error'));

    // Validar o Nome
    const nome = document.getElementById('nome');
    if(!nome.value.trim()) {
        showError(nome, 'error-nome');
        valid = false;
    }

    // Validar o Email
    const email = document.getElementById('email');
    if(!email.value.includes('@')) {
        showError(email, 'error-email');
        valid = false;
    }

    if(valid) {
        alert('Enviado com sucesso!');
        this.reset();
    }
});

function showError(input, errorId) {
    input.classList.add('error');
    document.getElementById(errorId).style.display = 'block';
}

// MENU HAMBÚRGUER

const btnMenu = document.getElementById('btn-menu');
const menuMobile = document.getElementById('menu-mobile');
const overlayMenu = document.getElementById('overlay-menu');
const btnFechar = document.getElementById('btn-fechar');

if (btnMenu) {
    btnMenu.addEventListener('click', () => {
        menuMobile.classList.add('abrir-menu');
        overlayMenu.classList.add('abrir-menu');
    });
}

function fecharMenu() {
    menuMobile.classList.remove('abrir-menu');
    overlayMenu.classList.remove('abrir-menu');
}

if (btnFechar) {
    btnFechar.addEventListener('click', fecharMenu);
}

if (overlayMenu) {
    overlayMenu.addEventListener('click', fecharMenu);
}