document.addEventListener("DOMContentLoaded", function() {

    // 1. Inicializa a biblioteca de animações (AOS)
    AOS.init({
        duration: 800,
        once: true,
        offset: 100,
    });

    // 2. Inicializa o carrossel (Swiper)
    const swiper = new Swiper('.projetos-carousel', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: false,
        pagination: {
            el: '.swiper-pagination',
            type: 'progressbar',
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
                spaceBetween: 30
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 30
            }
        }
    });

    // 3. Inicializa o accordion de processos
    const accordionCards = document.querySelectorAll('.processo-card');
    accordionCards.forEach(card => {
        card.addEventListener('click', () => {
            accordionCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
        });
    });

    // 4. NOVA ANIMAÇÃO DE SCROLL SUAVE PARA O TOPO
    const botaoVoltarTopo = document.querySelector('.footer-voltar-topo a');

    if (botaoVoltarTopo) {
        botaoVoltarTopo.addEventListener('click', (event) => {
            // Previne o comportamento padrão do link (o salto brusco para o topo)
            event.preventDefault();

            // Executa a rolagem suave para o topo da página
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

});