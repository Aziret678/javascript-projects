const container = document.querySelector('#postsContainer');
const loader = document.querySelector('#loader');
const logContainer = document.querySelector('#logContainer');

function customLog(message, isError = false) {
    const time = new Date().toLocaleTimeString();
    const color = isError ? 'red' : 'green';
    logContainer.innerHTML += `<p style="color: ${color};">[${time}] ${message}</p>`;
    logContainer.scrollTop = logContainer.scrollHeight;
}

async function getPosts(btn) {

    container.innerHTML = '';
    loader.style.display = 'block';
    btn.disabled = true;
    customLog('Fetching posts...');

    try {

        if (!response.ok) {
            throw new Error(`Ошибка HTTP! Статус: ${response.status}`);
        }

        const posts = await response.json();

        // Состояние успеха
        customLog(`Данные получены. Отрисовываю ${posts.length} карточек.`);

        posts.forEach(post => {
            const div = document.createElement('div');
            div.className = 'post-item';

            div.innerHTML = `
        <div class="post-meta">
          USER ID: ${post.userId} | ID: ${post.id}
        </div>
        <h4>${post.title}</h4>
        <p>${post.body}</p>
      `;

            container.appendChild(div);
        });
    } catch (error) {
        // Состояние ОШИБКА
        customLog(`ОШИБКА: ${error.message}`, true);

        container.innerHTML = `
    <div class="error-message">
      <strong>⚠ Ошибка загрузки:</strong><br>
      ${error.message}
    </div>
  `;
    } finally {
        // Завершение (всегда)
        loader.style.display = 'none';
        btn.disabled = false;
    }

}




// --- 2. ОТПРАВКА ДАННЫХ (POST) ---
async function createPost(btn) {
    // Состояние ОТПРАВКА (блокируем UI)
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = "⏳ Отправка...";
    customLog("Отправка данных (POST) на сервер...");

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts", {
                method: "POST",
                body: JSON.stringify({
                    title: "Новый учебный пост",
                    body: "Мы успешно вывели ID пользователя!",
                    userId: 99 // Для примера
                }),
                headers: {
                    "Content-type": "application/json; charset=UTF-8"
                }
            }
        );

        if (!response.ok)
            throw new Error("Не удалось отправить данные");

        const result = await response.json();

        // Уведомление об успехе
        customLog(
            `Успех! Сервер создал объект. Номер нового поста: ${result.id}`
        );
        alert(`Пост успешно имитирован!\nЕму присвоен ID: ${result.id}`);

    } catch (error) {
        customLog(`Ошибка: ${error.message}`, true);
    } finally {
        btn.disabled = false;
        btn.textContent = originalText;
    }
}

function clearAll() {
    container.innerHTML = '';
    logCi.innerHTML = '> системва очищена...<br>'
    customLog("готов к новоому тексту");
}