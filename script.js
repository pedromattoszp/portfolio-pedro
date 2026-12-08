// =========================================================
// Portfólio Pedro Mattos
// 1. Fluxo da abertura (à mão x automatizado)
// 2. Imagem ampliada do projeto
// 3. Link do menu marcado conforme a seção visível
// O site funciona sem JavaScript; isto só acrescenta interação.
// =========================================================

// ---------- 1. Fluxo ----------
const flow = document.querySelector(".flow");

if (flow) {
    const steps = [...flow.querySelectorAll(".flow-steps li")];
    const status = flow.querySelector(".flow-status");
    const replay = flow.querySelector("[data-replay]");
    const modeButtons = flow.querySelectorAll("[data-mode-btn]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timers = [];

    // Sem JS os botões não fariam nada, por isso vêm com "hidden" no HTML
    flow.querySelectorAll("[hidden]").forEach((el) => el.removeAttribute("hidden"));

    // Troca "formulário" ↔ "copiar e colar": texto real, que leitor de tela e tradutor leem
    const showHow = (mode) => steps.forEach((step) => {
        const how = step.querySelector(".step-how");
        how.textContent = how.dataset[mode];
    });

    // Cancela uma animação em andamento antes de começar outra
    const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

    // Marca as etapas como concluídas, uma de cada vez
    function runAutomation() {
        clearTimers();
        steps.forEach((step) => step.classList.remove("is-done"));

        if (reduceMotion) {
            steps.forEach((step) => step.classList.add("is-done"));
            status.textContent = "Cinco etapas, nenhuma digitação repetida.";
            return;
        }

        status.textContent = "Rodando…";
        steps.forEach((step, i) => {
            timers.push(setTimeout(() => step.classList.add("is-done"), 450 + i * 420));
        });
        timers.push(setTimeout(() => {
            status.textContent = "Cinco etapas, nenhuma digitação repetida.";
        }, 450 + steps.length * 420));
    }

    function setMode(mode) {
        flow.dataset.mode = mode;
        modeButtons.forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.modeBtn === mode)));
        showHow(mode);

        if (mode === "manual") {
            clearTimers();
            steps.forEach((step) => step.classList.remove("is-done"));
            status.textContent = "Cinco etapas, todas esperando alguém fazer.";
        } else {
            runAutomation();
        }
    }

    modeButtons.forEach((btn) => btn.addEventListener("click", () => setMode(btn.dataset.modeBtn)));
    replay.addEventListener("click", runAutomation);

    // Roda uma vez quando a página abre
    runAutomation();
}

// ---------- 2. Imagem ampliada ----------
// No HTML é um link para a imagem (funciona sempre). Em telas largas,
// o script cancela o link e mostra a imagem numa janela por cima da página.
// Em telas pequenas o link abre a imagem inteira, que dá para ampliar com os dedos.
const dialog = document.querySelector("#project-dialog");
const openLink = document.querySelector("[data-open-project]");
const wideScreen = window.matchMedia("(min-width: 700px)");

if (dialog && openLink && typeof dialog.showModal === "function") {
    openLink.addEventListener("click", (event) => {
        if (!wideScreen.matches) return;
        event.preventDefault();
        dialog.showModal();
    });
    dialog.querySelector("[data-close-dialog]").addEventListener("click", () => dialog.close());
    // O conteúdo está num div interno: o alvo só é o próprio dialog no fundo escuro
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
}

// ---------- 3. Menu acompanha a rolagem ----------
const navLinks = [...document.querySelectorAll("nav a[href^='#']")];
const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            // aria-current só no link da seção visível; nos outros o atributo sai
            navLinks.forEach((link) => {
                if (link.getAttribute("href") === `#${entry.target.id}`) link.setAttribute("aria-current", "true");
                else link.removeAttribute("aria-current");
            });
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach((section) => observer.observe(section));
}
