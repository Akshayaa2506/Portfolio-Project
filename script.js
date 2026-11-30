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

// ---------- Web projects (edit this list to add or change projects) ----------
// Leave `live` empty ('') to hide the "Live" button for a project.
const GITHUB = 'https://github.com/Akshayaa2506/';
const webProjects = [
  {
    title: 'Notes App (Full Stack)',
    desc: 'React frontend with signup/login where each user can add, edit and delete their own notes. Connected to the Notes API and deployed live.',
    tags: ['React', 'Tailwind CSS', 'Vercel'],
    repo: 'notes-app',
    live: 'https://notes-app-aksh-2cc0.vercel.app',
  },
  {
    title: 'Notes API',
    desc: 'REST API with JWT authentication, hashed passwords and per-user notes CRUD, backed by MongoDB.',
    tags: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    repo: 'notes-api',
    live: '',
  },
  {
    title: 'Recipe Finder',
    desc: 'Search meals and view ingredients and instructions using TheMealDB public API.',
    tags: ['React', 'Tailwind CSS', 'Public API'],
    repo: 'recipe-finder',
    live: '',
  },
  {
    title: 'Country Explorer',
    desc: 'Search countries and filter by region to see flag, capital, population and languages.',
    tags: ['React', 'Tailwind CSS', 'Public API'],
    repo: 'country-explorer',
    live: '',
  },
];

const webGrid = document.getElementById('web-projects');
webProjects.forEach(p => {
  const card = document.createElement('div');
  card.className = 'card';
  const tags = p.tags.map(t => `<span>${t}</span>`).join('');
  const live = p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live</a>` : '';
  card.innerHTML = `
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <p class="tags">${tags}</p>
    <p class="card-links">
      <a href="${GITHUB}${p.repo}" target="_blank" rel="noopener">GitHub</a>${live}
    </p>`;
  webGrid.appendChild(card);
});