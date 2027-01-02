(() => {
    const routes = {
        'dashboard.html': '#dashboard',
        'tasks.html': '#tasks',
        'companies.html': '#applications',
        'payments.html': '#finance',
        'calendar.html': '#calendar',
        'settings.html': '#settings',
        'career-focus.html': '#applications',
        'import.html': '#tasks',
        'tracker.html': '#applications'
    };
    const page = window.location.pathname.split('/').pop().toLowerCase();
    const route = routes[page];

    if (!route) return;

    const destination = new URL(`index.html${route}`, window.location.href);
    destination.search = window.location.search;
    window.location.replace(destination.href);
})();
