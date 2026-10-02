const arrUserName = [
    'Иванов Сергей', 
    'Петров Дмитрий', 
    'Смирнов Алексей', 
    'Кузнецов Павел', 
    'Попов Артем', 
    'Васильев Михаил', 
    'Морозов Виктор',
    'Новиков Александр', 
    'Егоров Максим',
    'Волков Кирилл',
    'Захаров Евгений', 
    'Сидоров Роман', 
    'Голубев Илья', 
    'Соколов Олег', 
    'Лебедев Степан',
    'Козлов Николай',
    'Смирнова Елена',
    'Иванова Мария',
    'Кузнецова Анна',
    'Попова Ольга',
    'Васильева Екатерина',
    'Морозова Наталья',
    'Новикова Юлия',
    'Егорова Ирина',
    'Волкова Татьяна',
    'Захарова Кристина',
    'Голубева Валентина',
    'Соколова Дарья',
    'Орлова Алина',
    'Федорова Полина',
    'Михайлова Марина',
    'mikhailova.m@list.ru'
]
const arrUserEmail = [
    'sergey.ivanov@mail.ru', 
    'd.petrov@yandex.ru', 
    'smirnov.alex@bk.ru', 
    'pkuznetsov@gmail.com', 
    'artem.popov_88@inbox.ru', 
    'mihail.v@outlook.com', 
    'morozov.v.p@rambler.ru', 
    'alex-novikov@workmail.com',
    'egorovmaks@list.ru',
    'kirill.volkov_93@mail.ru',
    'e.zakharov@yahoo.com', 
    'sidr_roman@bk.ru', 
    'ilia.golubev@gmail.com', 
    'o.sokolov@inbox.ru', 
    'lebedev.stepan@yandex.ru',
    'nik.kozlov@gmail.com', 
    'lena.smirnova@mail.ru', 
    'm.ivanova@yandex.ru',
    'anna_kuz@bk.ru',
    'olga.popova@gmail.com',
    'kate.vasilyeva@outlook.com',
    'morozova.nat@rambler.ru',
    'novikova.julia@list.ru',
    'irina.egorova_90@mail.ru',
    'tatiana.volk@inbox.ru',
    'kristina.z@yandex.ru',
    'golubeva.vp@gmail.com',
    'darya.sokolova@bk.ru',
    'alina.orlova@mail.ru',
    'fedorova.p@outlook.com',
    'mikhailova.m@list.ru',
    'anastasiya.lebedeva@yandex.ru'
]
const arrService = [
    'IPTV пакет', 
    'Поддержка', 
    'Переезд', 
    'Интернет', 
    'Интернет + ТВ', 
    'Роутер', 
    'Подключение', 
    'Техник'
]
const price = ['8 900 ₽', '0 ₽', '3 200 ₽', '12 400 ₽', '15 100 ₽', '5 600 ₽', '10 300 ₽', '1 900 ₽'];
const sla = ['Сегодня', '1 день', '2 дня', '4 часа', '3 часа', '2 часа', '—', '-1 день'];
const arrStatus = ['Активна', 'В работе', 'Ожидает', 'Просрочена', 'Закрыта']

function createApplications (appName, appId, userName, userEmail, service, status, summ, date, sla) {
    const {appName} = {
        id: appId,
        userName: userName,
        userEmail: userEmail,
        service: service,
        status: status,
        summ: summ,
        date: date,
        sla: sla
    }

    // далее инициализация в localStorage
}
const empty = 0 //заглушка

let applicationCount = 32;

for (i = 0; i <= applicationCount; i++) {
    const appId = 1001 + i
    const appName = 'Заявка {appId}'
    // зарандомить число и привязать его к услуге и сумме
    // зарандомить второе число чтобы к нему привязать статус и ?дату?
    // от даты образовать sla
    createApplications(appName, appId, arrUserName[i], arrUserEmail[i], arrService[empty], arrStatus[empty])
    // в атрибутах дописать сумму, дату, и sla
}

// в атрибуте количество отображаемых заявок
function getApplication() {
    // через innerHTML вписать в таблицу заявки
}

// по нажатию выбора отображаемого селектора с выбором количества заявок пишем срабатывание функции getApplication

// по дефолту в таблице должно быть пусто