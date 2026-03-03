//возвращает распарсенное значение
function safeGet(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        console.error("Ошибка при получении данных:", e);
        return null;
    }
}


function safeSet(key, value) {
    try {
        const stringValue = JSON.stringify(value);
        localStorage.setItem(key, stringValue); // Используем setItem
    } catch (e) {
        console.error("Ошибка при сохранении данных:", e);
    }
}


let tasks = safeGet('tasks') || [];
let currentTheme = localStorage.getItem('theme') || 'light';

//работа с историей посещений
const lastVisitTime = localStorage.getItem('lastVisit');
if (lastVisitTime) {
    document.getElementById('lastVisit').innerText = `Предыдущий визит: ${lastVisitTime}`;
}
//сохраняем текущее время для следующего раза
localStorage.setItem('lastVisit', new Date().toLocaleString());


function addTask() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();

    if (text !== "") {
        const newTask = {
            id: Date.now(),
            text: text,
            isCompleted: false
        };
        tasks.push(newTask);
        input.value = "";
        saveAndRender();
    }
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id ? {...task, isCompleted: !task.isCompleted } : task
    );
    saveAndRender();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRender();
}



function saveAndRender() {
    // Сохраняем состояние
    safeSet('tasks', tasks);

    const list = document.getElementById('taskList');
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement('li');
        if (task.isCompleted) li.classList.add('completed');

        li.innerHTML = `
            <span onclick="toggleTask(${task.id})" style="cursor:pointer">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Удалить</button>
        `;
        list.appendChild(li);
    });

    //обновляем статистику
    document.getElementById('totalTasks').innerText = tasks.length;
    document.getElementById('doneTasks').innerText = tasks.filter(t => t.isCompleted).length;
    document.getElementById('storageStatus').innerText = tasks.length > 0 ? "Данные в памяти" : "Пусто";
}

//переключение темы
const themeBtn = document.getElementById('themeToggle');

function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        themeBtn.innerText = " Светлая";
    } else {
        document.body.classList.remove('dark-mode');
        themeBtn.innerText = " Темная";
    }
}

themeBtn.addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', currentTheme); //сохраняем выбор темы
    applyTheme(currentTheme);
});

//полная очистка
function clearAllData() {
    if (confirm("Вы уверены, что хотите удалить все данные и сбросить настройки?")) {
        localStorage.clear(); //используем метод clear
        location.reload(); //перезагружаем страницу для сброса состояния
    }
}


applyTheme(currentTheme);
saveAndRender();