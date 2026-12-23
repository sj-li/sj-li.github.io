// Menus
const menus = [...document.querySelectorAll('[data-menu]')].map((button) => ({
    button,
    panel: document.getElementById(button.getAttribute('aria-controls')),
}));
const setOpen = ({ button, panel }, open) => {
    panel.classList.toggle('hidden', !open);
    button.setAttribute('aria-expanded', String(open));
};
menus.forEach((menu) => {
    menu.button.addEventListener('click', () => setOpen(menu, menu.panel.classList.contains('hidden')));
    menu.panel.addEventListener('click', (event) => event.target.closest('a') && setOpen(menu, false));
});
document.addEventListener('click', (event) => {
    menus.forEach((menu) => {
        if (!menu.button.contains(event.target) && !menu.panel.contains(event.target)) setOpen(menu, false);
    });
});
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') menus.forEach((menu) => setOpen(menu, false));
});

// Highlight the current section in the homepage navigation
const links = [...document.querySelectorAll('.nav-link[href^="#"]')];
if (links.length) {
    const sections = links.map((link) => document.querySelector(link.hash));
    const markCurrent = () => {
        const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
        const current = atEnd ? sections.length - 1 : sections.findLastIndex((section) => section.getBoundingClientRect().top < 160);
        links.forEach((link, i) => link.classList.toggle('active', i === current));
    };
    addEventListener('scroll', markCurrent, { passive: true });
    markCurrent();
}
