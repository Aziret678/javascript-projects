const BASE_URL = "https://jsonplaceholder.typicode.com";

const elements = {
    cards: document.getElementById("cards"),
    loader: document.getElementById("loader"),
    error: document.getElementById("error"),
    status: document.getElementById("status"),
    reload: document.getElementById("reloadBtn"),
    search: document.getElementById("searchInput"),
    form: document.getElementById("createForm"),
    title: document.getElementById("titleInput"),
    body: document.getElementById("bodyInput")
};

let postsState = [];

function toggleLoader(show) {
    elements.loader.hidden = !show;
}

function toggleError(show) {
    elements.error.hidden = !show;
}

function sanitize(text) {
    return String(text)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function fakeGpuInfo(id) {
    const memoryOptions = [8, 10, 12, 16, 24];
    const memory = memoryOptions[id % memoryOptions.length];
    const cost = 200 + (id % 20) * 30;
    return { memory, cost };
}

function drawCards(data) {
    elements.cards.innerHTML = "";

    data.forEach((item, index) => {
        const id = Number(item.id) || index + 1000;
        const { memory, cost } = fakeGpuInfo(id);

        const wrapper = document.createElement("div");
        wrapper.classList.add("card");
        wrapper.dataset.id = item.id;

        const color = `hsl(${(index * 50) % 360} 65% 60%)`;

        wrapper.innerHTML = `
            <h3>${sanitize(item.title)}</h3>
            <div class="meta">Memory: ${memory}GB • $${cost}</div>
            <p>${sanitize(item.body)}</p>

            <div class="cardActions">
                <button class="btn-comments">Показать комментарии</button>
                <button class="btn-delete" style="background:${color}; border:1px solid #ccc;">
                    Удалить
                </button>
            </div>

            <div class="comments"></div>
        `;

        elements.cards.appendChild(wrapper);
    });
}

async function fetchPosts() {
    toggleError(false);
    toggleLoader(true);

    try {
        const response = await fetch(`${BASE_URL}/posts`);
        if (!response.ok) throw new Error();

        const json = await response.json();
        const randomCount = 10 + Math.floor(Math.random() * 11);

        postsState = json.slice(0, randomCount);
        drawCards(postsState);

    } catch {
        toggleError(true);
    } finally {
        toggleLoader(false);
    }
}

function handleSearch() {
    const value = elements.search.value.trim().toLowerCase();

    const result = postsState.filter(post =>
        post.title.toLowerCase().includes(value)
    );

    drawCards(result);
}

async function loadComments(cardEl, postId) {
    const commentsBox = cardEl.querySelector(".comments");

    if (commentsBox.innerHTML) {
        commentsBox.innerHTML = "";
        return;
    }

    commentsBox.textContent = "Загрузка...";

    try {
        const response = await fetch(`${BASE_URL}/comments?postId=${postId}`);
        if (!response.ok) throw new Error();

        const list = await response.json();

        commentsBox.innerHTML = list.map(c => `
            <div class="comment">
                <div class="commentHead">
                    ${sanitize(c.name)} • ${sanitize(c.email)}
                </div>
                <div>${sanitize(c.body)}</div>
            </div>
        `).join("");

    } catch {
        commentsBox.textContent = "Ошибка загрузки";
    }
}

async function removePost(cardEl, postId) {
    if (!confirm("Удалить пост?")) return;

    try {
        const response = await fetch(`${BASE_URL}/posts/${postId}`, {
            method: "DELETE"
        });

        if (!response.ok) throw new Error();

        cardEl.remove();
        postsState = postsState.filter(p => Number(p.id) !== postId);

    } catch {
        alert("Ошибка удаления");
    }
}

async function addPost(title, body) {
    elements.status.textContent = "Создание...";

    try {
        const response = await fetch(`${BASE_URL}/posts`, {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=UTF-8" },
            body: JSON.stringify({ title, body, userId: 1 })
        });

        if (!response.ok) throw new Error();

        const created = await response.json();

        elements.status.textContent = `Создано: ID ${created.id}`;
        alert(`Новый пост создан (ID ${created.id})`);

        const newEntry = {...created, title, body };
        postsState.unshift(newEntry);
        handleSearch();

    } catch {
        elements.status.textContent = "Ошибка создания";
    }
}


/* --- EVENTS --- */

elements.reload.addEventListener("click", fetchPosts);
elements.search.addEventListener("input", handleSearch);

elements.form.addEventListener("submit", e => {
    e.preventDefault();

    const title = elements.title.value.trim();
    const body = elements.body.value.trim();

    if (!title || !body) return;

    addPost(title, body);
    elements.form.reset();
});

elements.cards.addEventListener("click", e => {
    const card = e.target.closest(".card");
    if (!card) return;

    const id = Number(card.dataset.id);

    if (e.target.classList.contains("btn-comments")) {
        loadComments(card, id);
    }

    if (e.target.classList.contains("btn-delete")) {
        removePost(card, id);
    }
});

fetchPosts();