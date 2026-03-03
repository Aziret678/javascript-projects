// ====== DOM элементы ======
const titleEl = document.getElementById('main-title');
const themeToggle = document.querySelector('#theme-toggle');

const btnAdd = document.getElementById('add-btn');
const btnClear = document.getElementById('clear-btn');
const inputTask = document.getElementById('user-input');
const taskList = document.getElementById('list');
const counter = document.getElementById('task-count');

// ====== Заголовок ======
titleEl.textContent = 'Работа с DOM';
titleEl.style.color = 'green';

// ====== Тема ======
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// ====== Счётчик ======
function updateCounter() {
    counter.textContent = taskList.children.length;
}

// ====== Создание задачи ======
function buildTask(text, date = '') {
    const item = document.createElement('li');
    item.style.display = 'flex';
    item.style.alignItems = 'center';
    item.style.gap = '8px';

    const textEl = document.createElement('span');
    textEl.className = 'task-text';
    textEl.textContent = text;

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Ред.';
    editBtn.className = 'btn-edit';

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удал.';
    deleteBtn.className = 'btn-del';

    const dateEl = document.createElement('small');
    dateEl.textContent = date;
    dateEl.style.marginLeft = 'auto';
    dateEl.style.opacity = '0.6';

    item.append(textEl, editBtn, deleteBtn, dateEl);
    return item;
}

// ====== Добавление задачи ======
function addTask() {
    const value = inputTask.value.trim();
    if (!value) return;

    const time = new Date().toLocaleString();
    taskList.append(buildTask(value, time));

    inputTask.value = '';
    updateCounter();
}

// ====== События ======
btnAdd.addEventListener('click', addTask);

inputTask.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTask();
});

btnClear.addEventListener('click', () => {
    taskList.innerHTML = '';
    updateCounter();
});

// ====== Делегирование кликов на список ======
taskList.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;

    // Удаление
    if (e.target.classList.contains('btn-del')) {
        li.remove();
        updateCounter();
    }

    // Отметить выполненным
    if (e.target.classList.contains('task-text')) {
        e.target.classList.toggle('completed');
    }

    // Редактирование
    if (e.target.classList.contains('btn-edit')) {
        const span = li.querySelector('.task-text');
        const input = document.createElement('input');
        input.value = span.textContent;
        input.style.flex = '1';

        li.replaceChild(input, span);
        e.target.textContent = 'Сохранить';
        e.target.className = 'btn-save';

        e.target.onclick = () => {
            const newSpan = document.createElement('span');
            newSpan.className = 'task-text';
            newSpan.textContent = input.value || 'Без названия';

            li.replaceChild(newSpan, input);
            e.target.textContent = 'Ред.';
            e.target.className = 'btn-edit';
            e.target.onclick = null;
        };
    }
});

// ====== Инициализация ======
updateCounter();