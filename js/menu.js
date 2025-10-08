document.addEventListener("DOMContentLoaded", function() {

    // Esta função contém TODO o seu código original.
    // Ela será chamada apenas DEPOIS que o menu for carregado na página.
    function ativarTodaLogicaDoMenu() {

        // --- LÓGICA DO MENU DESKTOP ---
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach(item => {
            const link = item.querySelector('.menu-link');
            if (link) {
                link.addEventListener('click', function(event) {
                    event.preventDefault();
                    const isAlreadyActive = item.classList.contains('ativo');
                    menuItems.forEach(otherItem => {
                        otherItem.classList.remove('ativo');
                    });
                    if (!isAlreadyActive) {
                        item.classList.add('ativo');
                    }
                });
            }
        });
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.menu-item')) {
                menuItems.forEach(item => {
                    item.classList.remove('ativo');
                });
            }
        });

        // --- LÓGICA DO MENU MOBILE (ABRIR/FECHAR) ---
        const botaoHamburger = document.querySelector('.botao-hamburger');
        const botaoFechar = document.querySelector('.botao-fechar');
        const menuMobile = document.querySelector('.menu-mobile-overlay');

        if (botaoHamburger && menuMobile) {
            botaoHamburger.addEventListener('click', () => {
                menuMobile.classList.add('ativo');
            });
        }
        if (botaoFechar && menuMobile) {
            botaoFechar.addEventListener('click', () => {
                menuMobile.classList.remove('ativo');
            });
        }

        // --- LÓGICA DO ACORDEÃO DO MENU MOBILE ---
        const submenuTriggers = document.querySelectorAll('.mobile-menu-trigger');
        submenuTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const menuItem = trigger.parentElement;
                menuItem.classList.toggle('aberto');
            });
        });
    }

    // --- LÓGICA PARA CARREGAR O HTML DO MENU EM QUALQUER PÁGINA ---
    const menuPlaceholder = document.getElementById('menu-placeholder');
    if (menuPlaceholder) {
        fetch('_menu.html') // 1. Busca o conteúdo do seu componente
            .then(response => {
                if (!response.ok) {
                    throw new Error('Arquivo _menu.html não encontrado.');
                }
                return response.text();
            })
            .then(data => {
                menuPlaceholder.innerHTML = data; // 2. Insere o menu na página
                ativarTodaLogicaDoMenu(); // 3. ATIVA todas as funções de clique do menu
            })
            .catch(error => {
                console.error('Erro ao carregar o menu:', error);
                menuPlaceholder.innerHTML = "<p style='color:red; text-align:center;'>Erro ao carregar o menu. Verifique o console para mais detalhes.</p>";
            });
    }
});

document.addEventListener("DOMContentLoaded", function() {

    // Função ÚNICA que ativa TODAS as funcionalidades do menu
    function ativarTodaLogicaDoMenu() {

        // --- LÓGICA DO MENU DESKTOP (DROPDOWN) E OVERLAY ---
        const menuItems = document.querySelectorAll('.menu-item');
        const pageOverlay = document.querySelector('.page-overlay'); // Seleciona o overlay

        menuItems.forEach(item => {
            const link = item.querySelector('.menu-link');
            if (link) {
                link.addEventListener('click', function (event) {
                    event.preventDefault();
                    const isAlreadyActive = item.classList.contains('ativo');
                    
                    // Fecha todos os menus antes de abrir o novo
                    menuItems.forEach(i => i.classList.remove('ativo'));
                    
                    if (!isAlreadyActive) {
                        item.classList.add('ativo');
                    }

                    // LÓGICA PARA ATIVAR/DESATIVAR O OVERLAY
                    if (document.querySelector('.menu-item.ativo')) {
                        pageOverlay.classList.add('ativo');
                    } else {
                        pageOverlay.classList.remove('ativo');
                    }
                });
            }
        });

        // Fecha o dropdown e o overlay se clicar fora
        document.addEventListener('click', function (event) {
            if (!event.target.closest('.menu-item')) {
                menuItems.forEach(item => item.classList.remove('ativo'));
                if (pageOverlay) { // Também remove a classe do overlay
                    pageOverlay.classList.remove('ativo');
                }
            }
        });

        // --- LÓGICA DO MENU MOBILE (ABRIR/FECHAR) ---
        const botaoHamburger = document.querySelector('.botao-hamburger');
        const botaoFechar = document.querySelector('.botao-fechar');
        const menuMobile = document.querySelector('.menu-mobile-overlay');

        if (botaoHamburger && menuMobile) {
            botaoHamburger.addEventListener('click', () => {
                menuMobile.classList.add('ativo');
            });
        }
        if (botaoFechar && menuMobile) {
            botaoFechar.addEventListener('click', () => {
                menuMobile.classList.remove('ativo');
            });
        }

        // --- LÓGICA DO ACORDEÃO DO MENU MOBILE ---
        const submenuTriggers = document.querySelectorAll('.mobile-menu-trigger');
        submenuTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const menuItem = trigger.parentElement;
                menuItem.classList.toggle('aberto');
            });
        });
    }

    // --- LÓGICA PARA CARREGAR O HTML DO MENU EM QUALQUER PÁGINA ---
    const menuPlaceholder = document.getElementById('menu-placeholder');
    if (menuPlaceholder) {
        fetch('_menu.html') // 1. Busca o conteúdo do seu componente
            .then(response => {
                if (!response.ok) {
                    throw new Error('Arquivo _menu.html não encontrado.');
                }
                return response.text();
            })
            .then(data => {
                menuPlaceholder.innerHTML = data; // 2. Insere o menu na página
                ativarTodaLogicaDoMenu(); // 3. ATIVA todas as funções de clique do menu
            })
            .catch(error => {
                console.error('Erro ao carregar o menu:', error);
                menuPlaceholder.innerHTML = "<p style='color:red; text-align:center;'>Erro ao carregar o menu. Verifique o console para mais detalhes.</p>";
            });
    }
});