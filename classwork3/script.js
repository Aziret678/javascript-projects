//приветствие при загрузке
const title = document.querySelector('#welcome-title');
const regForm = document.querySelector('#registration-form');
const passwordMatchError = document.querySelector('#password-match-error');

//показываем приветствие
const currentUserName = localStorage.getItem('currentUserName');
if (currentUserName) {
    title.textContent = `Привет, ${currentUserName}!`;
}





// профиль пользователя часть 5
const profileSection = document.querySelector('#profile-section');
const savedProfile = localStorage.getItem('userProfile');

if (savedProfile) {
    const user = JSON.parse(savedProfile);

    regForm.style.display = 'none';

    profileSection.style.display = 'block';

    document.querySelector('#profile-name').textContent = `Имя: ${user.name}`;
    document.querySelector('#profile-email').textContent = `Email: ${user.email}`;

    title.textContent = `Привет, ${user.name}!`;
}













// форм регистр
regForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(regForm);
    const data = Object.fromEntries(formData.entries());

    const password = data.password;
    const password2 = data.password2;

    //совпадения паролей
    if (password !== password2) {
        passwordMatchError.style.display = 'block';
        passwordMatchError.textContent = 'Пароли не совпадают!';
        return;
    } else {
        passwordMatchError.style.display = 'none';
    }

    //проверка парол
    const strongPasswordRegExp =
        /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

    if (!strongPasswordRegExp.test(password)) {
        alert(
            'Пароль должен содержать минимум 8 символов, одну заглавную букву, одну цифру и спецсимвол'
        );
        return;
    }






    //часть 3номер

    //сохраняем профиль пользователя
    const userProfile = {
        name: data.username,
        email: data.email,
        password: data.password
    };

    localStorage.setItem('userProfile', JSON.stringify(userProfile));
    localStorage.setItem('currentUserName', data.username);

    alert('регистрация успешна!');
    location.reload();
});


















//кнопка выхода
const logoutBtn = document.querySelector('#logout-btn');

if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        localStorage.clear();
        location.reload();
    });
}

//проверка длины пароля
const passwordInput = document.querySelector('#password');

passwordInput.addEventListener('input', () => {
    if (passwordInput.value.length < 6) {
        passwordInput.style.borderColor = 'red';
    } else {
        passwordInput.style.borderColor = 'green';
    }
});