const input = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const listEl = document.getElementById('task-list');
const countEl = document.querySelector('.count');
const filterButtons = document.querySelectorAll('.filter');

let tasks = [];
let filter = 'all';

function render() {
  listEl.innerHTML = '';
  const visible = tasks.filter(t => {
    if (filter === 'all') return true;
    if (filter === 'active') return !t.completed;
    return t.completed;
  });

  visible.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item';

    const btn = document.createElement('button');
    btn.setAttribute('aria-label', 'Toggle task');
    btn.textContent = task.completed ? '☑' : '☐';
    btn.addEventListener('click', () => toggleComplete(task.id));

    const span = document.createElement('span');
    span.className = 'task-title' + (task.completed ? ' task-completed' : '');
    span.textContent = task.title;
    span.addEventListener('click', () => toggleComplete(task.id));

    li.appendChild(btn);
    li.appendChild(span);
    listEl.appendChild(li);
  });

  const remaining = tasks.filter(t => !t.completed).length;
  countEl.textContent = `${remaining} tasks remaining`;
}

function addTask(title) {
  const trimmed = title.trim();
  if (!trimmed) return;
  tasks.push({ id: Date.now() + Math.random(), title: trimmed, completed: false });
  input.value = '';
  render();
}

function toggleComplete(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  render();
}

addBtn.addEventListener('click', () => addTask(input.value));
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask(input.value);
});

filterButtons.forEach(b => b.addEventListener('click', () => {
  filterButtons.forEach(btn => btn.classList.remove('active'));
  b.classList.add('active');
  filter = b.dataset.filter;
  render();
}));

// initial render
render();
