const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
let todos = JSON.parse(localStorage.getItem('todos')) || [];

function save() { localStorage.setItem('todos', JSON.stringify(todos)); }

function render() {
  list.innerHTML = '';
  todos.forEach((t, i) => {
    const li = document.createElement('li');
    if (t.done) li.classList.add('done');
    li.innerHTML = `<span>${t.text.replace(/</g, '&lt;')}</span>`;
    li.addEventListener('click', () => { t.done = !t.done; save(); render(); });
    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.addEventListener('click', e => { e.stopPropagation(); todos.splice(i, 1); save(); render(); });
    li.appendChild(del);
    list.appendChild(li);
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  todos.push({ text: input.value.trim(), done: false });
  input.value = '';
  save(); render();
});

render();
