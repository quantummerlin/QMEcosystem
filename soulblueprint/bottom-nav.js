(() => {
    const bar = document.querySelector('.qm-bottom-nav');
    const more = bar.querySelector('.qm-more');
    const summary = more.querySelector('summary');
    const input = document.getElementById('inputSection');
    const results = document.getElementById('resultsSection');

    function openPanel(hash, moveFocus = true) {
        if (!input || !['#readingForm', '#myReadingsSection'].includes(hash)) return;
        const panel = document.getElementById(hash.slice(1));
        results.classList.remove('active');
        results.style.display = 'none';
        input.style.display = 'block';
        panel.style.display = 'block';
        bar.querySelectorAll('a.qm-tab').forEach(link => {
            if (link.hash === hash) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
        panel.scrollIntoView({ block: 'start' });
        if (moveFocus) panel.focus({ preventScroll: true });
    }

    bar.addEventListener('click', event => {
        const link = event.target.closest('a');
        if (!link) return;
        more.open = false;
        if (!input || !link.hash || !link.classList.contains('qm-tab')) return;
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (location.hash !== link.hash) history.pushState(null, '', link.hash);
        openPanel(link.hash);
    });

    document.addEventListener('click', event => {
        if (more.open && !more.contains(event.target)) more.open = false;
    });

    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || !more.open) return;
        more.open = false;
        summary.focus();
    });

    if (input) {
        window.addEventListener('hashchange', () => openPanel(location.hash));
        document.addEventListener('DOMContentLoaded', () => openPanel(location.hash, false));
    }
})();
