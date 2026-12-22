(() => {
    const bar = document.querySelector('.qm-bottom-nav');
    const input = document.getElementById('inputSection');
    const results = document.getElementById('resultsSection');

    function openPanel(hash, moveFocus = true) {
        if (!input || !results || !bar || !['#readingForm', '#myReadingsSection'].includes(hash)) return;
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

    document.addEventListener('click', event => {
        const link = event.target.closest('a');
        if (!link) return;
        if (!input || link.origin !== location.origin || link.search !== location.search) return;
        if (link.pathname !== '/beyond-the-veil/' && link.pathname !== location.pathname) return;
        if (!['#readingForm', '#myReadingsSection'].includes(link.hash)) return;
        if (!bar?.contains(link) && !link.classList.contains('qm-welcome-start') && !link.closest('.qm-start-actions')) return;
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (link.hash === '#readingForm') {
            if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
        } else if (location.hash !== link.hash) {
            history.pushState(null, '', link.hash);
        }
        openPanel(link.hash);
    });

    if (input) {
        window.addEventListener('hashchange', () => openPanel(location.hash));
        document.addEventListener('DOMContentLoaded', () => openPanel(location.hash, false));
    }
})();
