document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Configuração do Observer para revelar os blocos na rolagem
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("animate-active");
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    // Seleciona os elementos e aplica o observador
    document.querySelectorAll(".fade-in, .slide-up").forEach(el => {
        revealObserver.observe(el);
    });

    // 2. Configuração do Observer específico para as Barras de Progresso
    const progressOptions = {
        threshold: 0.5 // Só anima a barra quando ela estiver bem visível
    };

    const progressObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetWidth = bar.getAttribute("data-width");
                // Aplica a largura final lida do HTML (acionando o CSS transition)
                bar.style.width = targetWidth;
                observer.unobserve(bar);
            }
        });
    }, progressOptions);

    // Aplica o observador em cada preenchimento de barra
    document.querySelectorAll(".progress-fill").forEach(bar => {
        progressObserver.observe(bar);
    });

});