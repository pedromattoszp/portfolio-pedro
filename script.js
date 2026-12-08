// Progressive enhancement: the page remains readable without JavaScript.
(() => {
    const composition = document.querySelector('.lens-composition');
    const description = document.querySelector('#lens-description');
    const lensCopy = {
        development: 'Construção de sites e aplicações web com foco em funcionamento, clareza e usabilidade.',
        automation: 'Automações com Apps Script e AppSheet para reduzir tarefas manuais e simplificar processos.',
        integration: 'Administração do Google Workspace e integração de ferramentas para apoiar a operação.'
    };
    document.querySelectorAll('[data-lens]').forEach((button) => {
        button.addEventListener('click', () => {
            composition.dataset.activeLens = button.dataset.lens;
            description.textContent = lensCopy[button.dataset.lens];
            document.querySelectorAll('[data-lens]').forEach((control) => {
                control.setAttribute('aria-pressed', String(control === button));
            });
        });
    });

    const dialog = document.querySelector('#project-dialog');
    const openProject = document.querySelector('[data-open-project]');
    document.querySelector('[data-close-dialog]').addEventListener('click', () => dialog.close());
    openProject.addEventListener('click', () => {
        if (typeof dialog.showModal !== 'function') {
            window.open('img/drop.png', '_blank', 'noopener');
            return;
        }
        dialog.showModal();
        document.body.classList.add('dialog-is-open');
    });
    dialog.addEventListener('click', (event) => {
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
        document.body.classList.remove('dialog-is-open');
        openProject.focus({ preventScroll: true });
    });

    // Mark the section in view without hijacking scrolling or moving focus.
    if ('IntersectionObserver' in window) {
        const links = [...document.querySelectorAll('nav a[href^="#"]')];
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                links.forEach((link) => {
                    if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
                    else link.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-15% 0px -50% 0px', threshold: 0 });
        // The introduction has no navigation item. Observing it clears the
        // previous section marker when the visitor returns to the top.
        const introduction = document.querySelector('#inicio');
        if (introduction) observer.observe(introduction);
        links.forEach((link) => {
            const section = document.querySelector(link.getAttribute('href'));
            if (section) observer.observe(section);
        });
    }
})();
