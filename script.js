const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

const savedTheme = localStorage.getItem('sayma-portfolio-theme');
if (savedTheme) root.setAttribute('data-theme', savedTheme);
updateThemeIcon();

themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  if (next === 'light') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', 'dark');
  localStorage.setItem('sayma-portfolio-theme', next);
  updateThemeIcon();
});

function updateThemeIcon() {
  themeToggle.textContent = root.getAttribute('data-theme') === 'dark' ? '☀' : '☾';
  themeToggle.setAttribute('aria-label', root.getAttribute('data-theme') === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}

menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();
