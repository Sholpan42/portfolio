const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('nav');
const githubButton = document.querySelector('.muted[title]');
if (githubButton) {
  githubButton.outerHTML = '<a class="button muted github-link" href="https://github.com/Sholpan42" target="_blank" rel="noreferrer">Открыть GitHub ↗</a>';
}
menuButton?.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
