// Создаем константуную перменную tg для доступа к встроенному объекту телеграмм
const tg = window.Telegram.WebApp;
// Сообщаем клиенту тг что приложение загрузилось и готово к работе
tg.ready();
// Переменная в памяти для того, чтобы зпомнить кем хочет войти пользователь
let selectedRole = null;

// находим на странице кнопки и затем при нажатии запускаем функцию передавая ей рольь
document.getElementById('starosta-btn').addEventListener('click', () => openAuth('starosta'));
document.getElementById('stud-btn').addEventListener('click', () => openAuth('student'));

function showScreen(screenId){
    // Чтобы браузер не отрисовал все стрницы сразу мы прячем каждую, а затем показываем выбранный экран
    document.querySelectorAll('.screen').forEach(el => el.hidden = true);
    document.getElementById(screenId).hidden = false;

    // Проверяем какой экран сейчас открыт, если первый экран, то прячем кнопку назад
    if(screenId === 'screen-role'){
        tg.BackButton.hide();
    } else {
        tg.BackButton.show();
    }
}


function openAuth(role){
    selectedRole = role;
    const isStarosta = role === 'starosta';
    // сокращенный if-else если староста то корона и т.д
    document.getElementById('auth-icon').textContent = isStarosta ? '♛' : '◈';
    document.getElementById('auth-subtitle').textContent = isStarosta ? 'Вход для старосты' : 'Вход для студента';
    document.getElementById('auth-description').textContent = isStarosta 
        ? 'Введите номер группы и код доступа для управления.' 
        : 'Введите номер вашей группы, чтобы смотреть расписание и новости.';
    // 
    // Находят в html коде два элемента для ввода кода и сохраняют ссылки на них в переменные
    // 
    const codeGroup = document.getElementById('code-group');
    const codeInput = document.getElementById('code-input')
    // Показываем поля в зависимости от выбранной роли и обязательно требуем codeInput
    codeGroup.hidden = !isStarosta;
    codeInput.required = isStarosta;
    // Вызываем легкий тактильный отклик при нажатии на кнопку
    if(tg.HapticFeedback){
        tg.HapticFeedback.impactOccurred('light');
    }
    showScreen('screen-auth');
}

// =========================
//   ИНИЦИАЛИЗАЦИЯ ПРИЛОЖЕНИЯ
// =========================

// Кнопка возвращения назад на экран выбора роли
tg.BackButton.onClick(() => {
    showScreen('screen-role');
});

// Срабатывает когда пользователь нажимает на кнопку продолжить
document.getElementById('auth-form').addEventListener('submit', (e) => {
    // Команда которая отменяет перезагрзку страницы по умолначанию
    e.preventDefault();
    // Забирают введенный текст из поля value и обрезают пробелы по краям
    const group = document.getElementById('group-input').value.trim();
    const code = document.getElementById('code-input').value.trim();

    console.log('Вход', {role: selectedRole, group, code});
});

// Показываем стартовый экран выбора роли
showScreen('screen-role');

