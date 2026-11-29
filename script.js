// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Dark mode toggle (remembers choice)
const root = document.documentElement;
const toggle = document.getElementById('theme-toggle');
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
if (saved) root.dataset.theme = saved;
toggle.textContent = root.dataset.theme === 'dark' ? '☀️' : '🌙';
toggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  toggle.textContent = next === 'dark' ? '☀️' : '🌙';
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// Fade-in sections on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Add your LinkedIn profile URL here:
const LINKEDIN_URL = '';
const li = document.getElementById('linkedin');
if (LINKEDIN_URL) li.href = LINKEDIN_URL; else li.style.display = 'none';