const taskForm = document.querySelector('#task-form');
const taskInput = document.querySelector('#get-task');
const searchInput = document.querySelector('#search-input');
const livePreview = document.querySelector('#live-preview');
const taskParent = document.querySelector('#task-parent');

taskInput.addEventListener('input', function() {
    livePreview.textContent = taskInput.value.trim() || '(пусто)';
});

taskForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const text = taskInput.value.trim();
    if (text === '') return;

    const newTask = createTaskElement(text);
    taskParent.appendChild(newTask);

    taskInput.value = '';
    livePreview.textContent = '';
    filterTasks();
});

function createTaskElement(text) {
    const li = document.createElement('li');
    li.className = 'task-item';

    const span = document.createElement('span');
    span.textContent = text;
    span.style.cursor = 'pointer';

    const btn = document.createElement('button');
    btn.className = 'delete-btn';
    btn.innerHTML = '<span>Удалить</span>';

    li.appendChild(span);
    li.appendChild(btn);

    return li;
}

taskParent.addEventListener('click', function(e) {
    const deleteBtn = e.target.closest('.delete-btn');
    if (deleteBtn) {
        deleteBtn.closest('.task-item').remove();
        filterTasks();
        return;
    }
});

taskParent.addEventListener('dblclick', function(e) {
    const span = e.target.closest('span');
    if (!span) return;
    if (span.parentElement.classList.contains('completed')) return;

    startEditing(span);
});

function startEditing(span) {
    const oldText = span.textContent;
    const input = document.createElement('input');
    input.type = 'text';
    input.value = oldText;
    input.style.width = '80%';

    span.replaceWith(input);
    input.focus();
    input.select();

    function save() {
        const newSpan = document.createElement('span');
        newSpan.textContent = input.value.trim() || oldText;
        input.replaceWith(newSpan);
        filterTasks();
    }

    input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') save();
        if (e.key === 'Escape') {
            const newSpan = document.createElement('span');
            newSpan.textContent = oldText;
            input.replaceWith(newSpan);
        }
    });

    input.addEventListener('blur', save);
}

function filterTasks() {
    const query = searchInput.value.toLowerCase().trim();

    Array.from(taskParent.children).forEach(function(item) {
        const taskText = item.querySelector('span');
        if (!taskText) return;

        const text = taskText.textContent.toLowerCase();

        if (query === '' || text.includes(query)) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
}

searchInput.addEventListener('input', filterTasks);

const grid = document.querySelector('#grid-container');
grid.addEventListener('click', function(e) {
    if (!e.target.classList.contains('box')) return;

    grid.querySelectorAll('.box').forEach(function(box) {
        box.classList.remove('active');
    });

    e.target.classList.add('active');
});

document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    alert('Правый клик отключен');
});



// локадльное хранилище для задач
const inputSearch = document.querySelector('#get-task');
const saveBtn = document.querySelector('#add-task-btn');
// const task-parent = document.querySelector('#task-parent');



saveBtn.addEventListener('click', () => {
    const name = inputSearch.value;
    localStorage.setItem('#todolist', name);
    title.textContent = `Welcome, ${name}!`;
    inputSearch.value = '';
});