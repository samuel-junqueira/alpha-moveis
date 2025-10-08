document.addEventListener("DOMContentLoaded", function() {

    // 1. Inicializa a biblioteca de animações de scroll (AOS)
    AOS.init({
        duration: 800, // Duração das animações em milissegundos
        once: true,    // A animação acontece apenas uma vez ao rolar a página
    });

    // 2. Inicializa o slider da página de categoria (Swiper)
    const categoriaSlider = new Swiper('.categoria-slider', {
        // Opções do slider
        loop: true, // Habilita o looping infinito das imagens
        
        // Efeito de transição (opcional, mas elegante)
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },

        // Ativa a navegação pelas setas
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        // Passa as imagens automaticamente (opcional)
        autoplay: {
            delay: 5000, // Passa a cada 5 segundos
            disableOnInteraction: true, // Para de passar automaticamente se o usuário interagir
        },
    });

});