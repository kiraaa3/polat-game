// ===================== СЮЖЕТ, ГЛАВЫ И МИНИ-ИГРЫ =====================
'use strict';
let F = {}; // флаги текущей главы
const lock = () => { G.busy = true; }, free = () => { G.busy = false; };
async function talk(fn) { lock(); try { await fn(); } finally { free(); } }
function Hot(o) { return Object.assign({ y: 330, w: 80, h: 120 }, o); }
function face(a, x) { a.dir = x > a.x ? 1 : -1; }
async function walkActor(a, x) { a.tx = x; while (Math.abs(a.x - x) > 3) await sleep(30); a.moving = false; }
const she = G.comp, he = G.player;

// ---------- Воспоминания для альбома ----------
const MEMORIES = [
  { id: 'msg', ch: 0, icon: 'msg', img: 'mem/msg.jpg', title: 'Первое сообщение', note: '19 июня 2025, 20:19. Стикер и ответ «привет». С этого всё началось.', photos: ['p_blazer'] },
  { id: 'ticket', ch: 1, icon: 'ticket', img: 'mem/ticket.jpg', title: 'Билет первой встречи', note: '21 июня 2025. Парк Революции, кафе «Кекс», набережная — и несколько часов, пролетевших как минута.', photos: ['p_park', 'p_meet_her', 'p_meet_him', 'p_selfie'] },
  { id: 'polaroid', ch: 2, icon: 'polaroid', img: 'mem/polaroid.jpg', title: 'Фото с альпаками', note: 'Парк, бадминтон, альпаки, электричка в Мержаново и закат над Азовским морем. Лето, которого было мало.', photos: ['p_mirror_couple', 'p_him'] },
  { id: 'route', ch: 3, icon: 'route', img: 'mem/route.jpg', title: 'Маршрут Ростов → Екатеринбург', note: '«Поедешь со мной?» — «С кайфом, поехали!»', photos: [] },
  { id: 'card', ch: 6, icon: 'card', img: 'mem/card.jpg', title: 'Полатикус', note: 'Анатомия, пересказы до ночи и самое официальное прозвище на свете.', photos: [] },
  { id: 'key', ch: 4, icon: 'key', img: 'mem/key.jpg', title: 'Ключи от первой квартиры', note: 'Екатеринбург, съёмная квартира, коробки и первая корзина на Ozon. Наш первый общий дом.', photos: ['p_mirror'] },
  { id: 'tower', ch: 5, icon: 'tower', img: 'mem/tower.jpg', title: 'Вид с «Высоцкого»', note: 'Набережная Исети, музей и весь Екатеринбург с высоты. Новый город — вдвоём.', photos: [] },
  { id: 'tomyam', ch: 7, icon: 'bowl', img: 'mem/tomyam.jpg', title: 'Субботний том ям', note: 'Каждую субботу вечером: том ям и бабл ти для Киры, курица терияки с рисом и лимонад для Полата.', photos: [] },
  { id: 'ski', ch: 8, icon: 'ski', img: 'mem/ski.jpg', title: 'Первый спуск', note: '25 января 2026. Кира учила Полата кататься на лыжах. Не обошлось без трудностей, но Полат освоил этот вид спорта ♡', photos: [] },
  { id: 'winterfarm', ch: 9, icon: 'snowalpaca', img: 'mem/winterfarm.jpg', title: 'Альпаки в мороз', note: '19 февраля 2026. Больше минус десяти, гирлянды, альпаки и олени. Холодно — но очень уютно.', photos: [] },
  { id: 'home', ch: 10, icon: 'home', img: 'mem/home.jpg', title: 'Обратный билет', note: 'Иногда планы меняются. Мы поменяли город, но не поменяли главное: дом — там, где мы.', photos: [] },
  { id: 'box', ch: 11, icon: 'box', img: 'mem/box.jpg', title: 'Переезд', note: 'Вокзал, мамины слёзы радости, объятия и коробки, которые наконец разбираются у нас дома, в Ростове.', photos: [] },
  { id: 'badge', ch: 12, icon: 'badge', img: 'mem/badge.jpg', title: 'Вилли ♡', note: 'Reels перед сном, корм раз в два дня в отдельном контейнере, немного свежей воды и прогулки по кровати. Вилли — самый спокойный член нашей семьи ♡', photos: [] },
  { id: 'pitkofe', ch: 13, icon: 'cup', img: 'mem/pitkofe.jpg', title: 'Чек на кофе', note: 'Боул с лососем и кола без сахара (или кофе) для Киры, сырная пицца — всегда — для Полата. И разговоры обо всём на свете.', photos: [] },
  { id: 'postcard', ch: 14, icon: 'postcard', img: 'mem/postcard.jpg', title: 'Открытка с мышками', note: 'Кино, шоколадный попкорн и открытка, нарисованная Кирой. Она рисует их для Полата уже больше года — и он хранит каждую ♡', photos: [] },
  { id: 'micra', ch: 15, icon: 'micra', img: 'mem/micra.jpg', title: 'Голубая Micra', note: 'Наша голубая Micra, поездки по Ростову и мойка, после которой она как новая.', photos: [] },
  { id: 'family', ch: 16, icon: 'family', img: 'mem/family.jpg', title: 'Семья Полата', note: 'Ворчливый Чарлик, Алишан и Давлат, мама с Ваней, бабушка с дедушкой, Игорь и Лора с Боней. Они все так скучали по Полату!', photos: [] },
  { id: 'sea', ch: 17, icon: 'ring', img: 'mem/sea.jpg', title: 'Розовый круг', note: 'Так прошло утро одного из тёплых дней в августе — на берегу Чёрного моря.', photos: [] },
  { id: 'shell', ch: 18, icon: 'shell', img: 'mem/shell.jpg', title: 'Год вместе', note: '6 августа — год вместе. Олимпийский парк, ужин в ресторане и закат у моря. «Я верю в то, что у нас всё будет» — «Я тоже в это верю, Солнце» ♡', photos: [] },
  { id: 'roza', ch: 19, icon: 'mountain', img: 'mem/roza.jpg', title: 'Роза Хутор', note: 'Поезд вдоль гор, канатка над лесом, родельбан и вершина 2320 метров — выше облаков ♡', photos: [] },
  { id: 'gift', ch: 20, icon: 'gift', img: 'mem/gift.jpg', title: 'Продолжение следует…', note: 'Пусть игра о нашей истории любви уже заканчивается, но наша история продолжается дальше!', photos: [] },
];

// ==================== МИНИ-ИГРЫ ====================
// --- чат в Telegram (переписка глазами Полата) ---
const CHAT = [
  { d: '19 июня 2025' },
  { f: 'out', t: '20:19', stk: 'hello' },
  { f: 'in', t: '20:20', x: 'привет' },
  { f: 'out', t: '20:21', x: 'Ненадолго в Ростове? Когда уезжаешь?' },
  { f: 'in', t: '20:23', x: 'да я тут живу' },
  { f: 'in', t: '20:23', x: 'если поступить получится , то в августе только' },
  { f: 'in', t: '20:23', x: 'уеду' },
  { f: 'out', t: '20:23', x: 'А вообще не отсюда?', r: 'да я тут живу', rn: 'Кира', ed: 1 },
  { f: 'out', t: '20:24', x: '*А' },
  { f: 'in', t: '20:24', x: 'отсюда' },
  { f: 'in', t: '20:24', x: 'родилась тут и всю жизнь прожила' },
  { f: 'in', t: '20:24', x: 'а ты?' },
  { f: 'out', t: '20:25', big: '😂' },
  { f: 'out', t: '20:25', x: 'Думаешь ё*нулся\nПро себя спрашиваю' },
  { f: 'out', t: '20:25', x: 'Отсюда нет' },
  { f: 'out', t: '20:25', x: 'Ну я тут 4 года', r: 'а ты?', rn: 'Кира' },
  { f: 'out', t: '20:25', x: 'И пока тут буду', ed: 1 },
  { f: 'out', t: '20:26', x: 'Неплохой город же?', r: 'родилась тут и всю жизнь прожила', rn: 'Кира' },
  { f: 'in', t: '20:26', x: 'неплохой' },
  { f: 'in', t: '20:26', x: 'но с образованием тут не очень' },
  { f: 'in', t: '20:26', x: 'в плане универов', ed: 1 },
  { f: 'out', t: '20:26', x: 'Ну это очевидно да' },
  { f: 'out', t: '20:26', x: 'Где самое лучшее' },
  { f: 'out', t: '20:27', x: 'Явно не тут' },
  { f: 'in', t: '20:27', x: 'а ты откуда , если не секрет?' },
  { f: 'out', t: '20:27', x: 'Я отсюда' },
  { f: 'out', t: '20:27', x: 'С Ростова' },
  { f: 'in', t: '20:27', big: '👀', r: 'Ну я тут 4 года', rn: 'Полат' },
  { f: 'out', t: '20:27', x: 'Или ты про что' },
  { f: 'in', t: '20:27', x: 'ты ж написал, что 4 года тут' },
  { f: 'in', t: '20:27', x: 'а остальное время?' },
  { f: 'out', t: '20:27', x: 'А ты в целом' },
  { f: 'in', t: '20:27', x: 'да' },
  { f: 'out', t: '20:27', x: 'Ну в Сочи я родился' },
  { f: 'out', t: '20:28', x: 'Потом сюда приехал' },
  { f: 'out', t: '20:28', x: 'И переехал' },
  { f: 'in', t: '20:28', x: 'как занесло сюда , ахах?' },
  { f: 'out', t: '20:28', x: 'Сюда это куда?' },
  { f: 'in', t: '20:28', x: 'сочи кайф мне кажется' },
  { f: 'in', t: '20:28', x: 'в ростов', r: 'Сюда это куда?', rn: 'Полат' },
  { f: 'out', t: '20:28', x: 'Ты была там?', r: 'сочи кайф мне кажется', rn: 'Кира' },
  { f: 'in', t: '20:28', x: 'да' },
  { f: 'out', t: '20:28', x: 'Проездом?' },
  { f: 'out', t: '20:28', x: 'Или жила' },
  { f: 'in', t: '20:29', x: 'ну может это так кажется, когда отдыхаешь', re: '🤣' },
  { f: 'out', t: '20:29', x: 'Адлер или центр Сочи именно?' },
  { f: 'in', t: '20:29', x: 'отдыхала', r: 'Проездом?', rn: 'Полат' },
  { f: 'in', t: '20:29', x: 'сочи', r: 'Адлер или центр Сочи именно?', rn: 'Полат' },
  { f: 'out', t: '20:30', v: '0:30', r: 'сочи кайф мне кажется', rn: 'Кира' },
  { f: 'out', t: '20:30', x: 'Ну а так нормально' },
  { f: 'out', t: '20:30', x: 'Но маленький ещё город сам' },
  { f: 'out', t: '20:30', x: 'Это тоже важно' },
  { f: 'in', t: '20:30', x: 'насчет того, что дорого, да, согласна', ed: 1 },
  { f: 'in', t: '20:31', x: 'ты учишься еще?' },
  { f: 'in', t: '20:31', x: 'или работаешь уже' },
  { f: 'out', t: '20:32', x: 'Нет' },
  { f: 'out', t: '20:32', x: 'Да', r: 'или работаешь уже', rn: 'Кира' },
  { f: 'out', t: '20:32', x: 'Ты только сейчас поступаешь что ли?' },
  { f: 'in', t: '20:32', x: 'да' },
  { f: 'out', t: '20:32', x: '11 класс закончила?' },
  { f: 'in', t: '20:32', x: 'да', r: '11 класс закончила?', rn: 'Полат' },
  { f: 'out', t: '20:32', x: 'Или переводишься' },
  { f: 'in', t: '20:32', x: 'не', r: 'Или переводишься', rn: 'Полат' },
  { f: 'in', t: '20:32', x: 'закончила' },
  { f: 'in', t: '20:32', x: 'только' },
  { f: 'out', t: '20:33', x: 'Ты сколько была там? Неделю?', r: 'ну может это так кажется, когда отдыхаешь', rn: 'Кира' },
  { f: 'in', t: '20:33', x: 'да, но я не один раз ездила', r: 'Ты сколько была там? Неделю?', rn: 'Полат' },
  { f: 'in', t: '20:34', x: 'я отойду мин на 10-15 и вернусь, ладно?' },
  { f: 'in', t: '20:34', x: 'а то меня тут отвлекают чуть-чуть' },
  { f: 'out', t: '20:34', x: 'Такая вежливая', key: 1 },
  { f: 'out', t: '20:34', x: 'Давай' },
  { f: 'out', t: '20:34', x: 'Первый раз так предупреждают' },
  { f: 'in', t: '20:34', x: 'это серьезно или сарказм?', r: 'Такая вежливая', rn: 'Полат' },
  { f: 'out', t: '20:34', x: 'Да реально' },
  { f: 'in', t: '20:34', x: 'ну хорошо)' },
  { f: 'in', t: '20:34', x: 'приятно слышать' },
  { f: 'out', t: '20:37', v: '0:18', r: 'я отойду мин на 10-15 и вернусь, ладно?', rn: 'Кира' },
  { sys: '…прошло 10 минут…' },
  { f: 'in', t: '20:46', x: 'я тут' },
  { f: 'in', t: '20:47', x: 'рано так', r: 'Голосовое сообщение', rn: 'Полат' },
  { f: 'in', t: '20:47', x: 'жесть' },
  { f: 'in', t: '20:47', x: 'я наоборот сегодня буду долго сидеть' },
  { f: 'out', t: '20:47', x: 'А ты во сколько?' },
  { f: 'out', t: '20:47', x: 'До 5?', r: 'я наоборот сегодня буду долго сидеть', rn: 'Кира' },
  { f: 'in', t: '20:47', x: 'результат хочу посмотреть сразу как он появится' },
  { f: 'in', t: '20:47', x: 'не', r: 'До 5?', rn: 'Полат' },
  { f: 'out', t: '20:47', x: 'Аа' },
  { f: 'out', t: '20:47', x: 'Ты не знаешь ещё что ли' },
  { f: 'in', t: '20:47', x: 'до 2 может' },
  { f: 'in', t: '20:48', x: 'биология сегодня приходит', r: 'Ты не знаешь ещё что ли', rn: 'Полат' },
  { f: 'in', t: '20:48', x: 'остальные пришли' },
  { f: 'out', t: '20:48', x: 'Русский сколько?' },
  { f: 'in', t: '20:48', x: '86' },
  { f: 'out', t: '20:48', x: 'Блин у меня меньше было' },
  { f: 'out', t: '20:48', x: 'Ладно' },
  { f: 'out', t: '20:48', x: 'А что третье?', r: 'биология сегодня приходит', rn: 'Кира' },
  { f: 'in', t: '20:49', v: '0:23' },
  { f: 'in', t: '20:49', x: 'химия', r: 'А что третье?', rn: 'Полат' },
  { f: 'in', t: '20:50', v: '0:10' },
  { f: 'out', t: '20:51', x: 'Хз хз' },
  { f: 'out', t: '20:51', x: 'Хотя сейчас может' },
  { f: 'in', t: '20:51', v: '0:09' },
  { f: 'out', t: '20:51', x: '4 года почти прошло' },
  { f: 'out', t: '20:52', x: 'Есть результаты?', r: 'химия', rn: 'Кира' },
  { f: 'in', t: '20:52', x: 'да', r: 'Есть результаты?', rn: 'Полат' },
  { f: 'out', t: '20:52', x: 'Сколько?' },
  { f: 'in', t: '20:52', res: 1 },
  {"f": "out", "t": "20:53", "x": "Хорош"},
  {"f": "out", "t": "20:53", "x": "Практически сотка"},
  {"f": "in", "t": "20:53", "v": "0:44", "r": "Хотя сейчас может", "rn": "Полат"},
  {"f": "in", "t": "20:54", "x": "почти", "r": "Практически сотка", "rn": "Полат"},
  {"f": "in", "t": "20:54", "x": "но 100 это нереально мне кажется"},
  {"f": "out", "t": "20:55", "v": "0:09", "r": "Голосовое сообщение", "rn": "Кира"},
  {"f": "out", "t": "20:55", "x": "Но я уверен там 90 будет минимум"},
  {"f": "in", "t": "20:55", "v": "0:37", "re": "💯"},
  {"f": "in", "t": "20:55", "x": "да ну", "r": "Но я уверен там 90 будет минимум", "rn": "Полат"},
  {"f": "in", "t": "20:55", "x": "ахаха"},
  {"f": "out", "t": "20:56", "x": "++", "r": "Голосовое сообщение", "rn": "Кира"},
  {"f": "out", "t": "20:56", "x": "Куда планировала?"},
  {"f": "out", "t": "20:56", "x": "А"},
  {"f": "out", "t": "20:56", "x": "Ну у тебя мед"},
  {"f": "out", "t": "20:56", "x": "Выбор небольшой здесь"},
  {"f": "in", "t": "20:57", "v": "0:45"},
  {"f": "out", "t": "20:58", "x": "Фактит"},
  {"f": "out", "t": "20:58", "x": "Нечего здесь делать"},
  {"f": "in", "t": "20:59", "v": "0:27"},
  {"f": "in", "t": "21:00", "x": "поступал куда-то ?", "r": "4 года почти прошло", "rn": "Полат"},
  {"f": "in", "t": "21:01", "x": "или не захотел"},
  {"f": "out", "t": "21:01", "x": "Ты прям знаешь точно что хочешь работать?"},
  {"f": "out", "t": "21:01", "x": "По специальности"},
  {"f": "out", "t": "21:01", "x": "Ну в дгту", "r": "поступал куда-то ?", "rn": "Кира"},
  {"f": "in", "t": "21:01", "x": "кардиолог", "r": "Ты прям знаешь точно что хочешь работать?", "rn": "Полат"},
  {"f": "in", "t": "21:01", "x": "да"},
  {"f": "out", "t": "21:01", "x": "Первый курс не закончился, я уже потерялся"},
  {"f": "out", "t": "21:01", "x": "Нечего делать там"},
  {"f": "in", "t": "21:01", "x": "почему?"},
  {"f": "in", "t": "21:01", "x": "не понравилось?"},
  {"f": "out", "t": "21:01", "x": "Тем более направление гуманитарное"},
  {"f": "out", "t": "21:01", "x": "В техническом вузе"},
  {"f": "in", "t": "21:01", "x": "у меня подруга учится там"},
  {"f": "out", "t": "21:01", "x": "Уже намёк"},
  {"f": "out", "t": "21:01", "x": "Да", "r": "не понравилось?", "rn": "Кира"},
  {"f": "in", "t": "21:01", "x": "на лингвиста", "r": "у меня подруга учится там", "rn": "Кира"},
  {"f": "out", "t": "21:02", "x": "Ну и я не планировал закачивать"},
  {"f": "out", "t": "21:02", "x": "Хз что там", "r": "на лингвиста", "rn": "Кира"},
  {"f": "out", "t": "21:02", "x": "У меня реклама была", "ed": 1},
  {"f": "out", "t": "21:02", "x": "Связи с общественностью"},
  {"f": "in", "t": "21:02", "x": "поняла"},
  {"f": "out", "t": "21:03", "x": "В какой части города живёшь вообще?"},
  {"f": "in", "t": "21:03", "x": "Сельмаш 💀"},
  {"f": "in", "t": "21:03", "x": "а ты?"},
  {"f": "out", "t": "21:03", "x": "Я на северном можно сказать"},
  {"f": "out", "t": "21:03", "x": "Пойдёт", "r": "Сельмаш 💀", "rn": "Кира"},
  {"f": "out", "t": "21:04", "x": "Я конечно там проездом был"},
  {"f": "out", "t": "21:04", "x": "Но вроде не так плохо"},
  {"f": "in", "t": "21:04", "v": "0:13"},
  {"f": "in", "t": "21:05", "v": "0:09", "re": "🤣"},
  {"f": "out", "t": "21:05", "x": "Александровка топовая да"},
  {"f": "out", "t": "21:05", "x": "Чем сейчас занята?\nПомимо ожидая результатов"},
  {"f": "out", "t": "21:05", "x": "Подготовки и прочего"},
  {"f": "in", "t": "21:06", "v": "0:26"},
  {"f": "in", "t": "21:06", "x": "черепаху кормлю", "r": "Чем сейчас занята? Помимо ожидая результатов", "rn": "Полат"},
  {"f": "in", "t": "21:06", "x": "живет у меня"},
  {"f": "in", "t": "21:06", "x": "вместо кошки или собаки"},
  {"f": "out", "t": "21:06", "x": "Часто вечером ходишь?", "r": "Голосовое сообщение", "rn": "Кира"},
  {"f": "in", "t": "21:06", "x": "питомец в общем"},
  {"f": "in", "t": "21:06", "x": "стараюсь одна не ходить", "r": "Часто вечером ходишь?", "rn": "Полат"},
  {"f": "in", "t": "21:07", "v": "0:21", "re": "🤣"},
  {"f": "out", "t": "21:08", "x": "Чкаловский жёстко"},
  {"f": "in", "t": "21:08", "x": "да"},
  {"f": "out", "t": "21:08", "x": "Но я там не был"},
  {"f": "out", "t": "21:08", "x": "А в остальное время?", "r": "черепаху кормлю", "rn": "Кира"},
  {"f": "in", "t": "21:09", "v": "0:10"},
  {"f": "in", "t": "21:11", "v": "0:44"},
  {"f": "in", "t": "21:11", "v": "0:11"},
  {"f": "out", "t": "21:12", "x": "Да, неблагодарную эту работу скип"},
  {"f": "out", "t": "21:12", "x": "Там жёстко"},
  {"f": "out", "t": "21:12", "x": "Часто гуляешь?", "r": "Голосовое сообщение", "rn": "Кира"},
  {"f": "in", "t": "21:12", "x": "ну так"},
  {"f": "in", "t": "21:12", "x": "когда друзья свободны, хожу"},
  {"f": "in", "t": "21:12", "x": "пару раз в неделю сейчас"},
  {"f": "in", "t": "21:13", "v": "0:25"},
  {"f": "out", "t": "21:14", "x": "А на дв кого ищешь? Давно там?"},
  {"f": "in", "t": "21:15", "x": "не очень давно, периодически захожу, листаю", "r": "А на дв кого ищешь? Давно там?", "rn": "Полат"},
  {"f": "in", "t": "21:15", "x": "общение", "r": "А на дв кого ищешь? Давно там?", "rn": "Полат"},
  {"f": "in", "t": "21:15", "x": "вряд ли кто-то захочет встречаться, зная что я уеду скорее всего"},
  {"f": "in", "t": "21:15", "x": "поэтому пока так"},
  {"f": "out", "t": "21:15", "x": "Пушкинская база", "r": "Голосовое сообщение", "rn": "Кира"},
  {"f": "out", "t": "21:15", "x": "Центр хороший в Ростове"},
  {"f": "out", "t": "21:16", "x": "Сочи меньше гораздо"},
  {"f": "in", "t": "21:16", "x": "да"},
  {"f": "in", "t": "21:16", "x": "мне тоже нравится"},
  {"f": "out", "t": "21:16", "x": "Одна навагинская"},
  {"f": "out", "t": "21:16", "x": "Платанова аллея"},
  {"f": "out", "t": "21:16", "x": "Курортный проспект"},
  {"f": "out", "t": "21:16", "x": "Моремолл максимум"},
  {"f": "in", "t": "21:17", "x": "ну да, в Ростове побольше мест будет"},
  {"f": "in", "t": "21:17", "x": "для встреч"},
  {"f": "in", "t": "21:17", "x": "а ты ?", "r": "А на дв кого ищешь? Давно там?", "rn": "Полат"},
  {"f": "out", "t": "21:18", "x": "Я тоже"},
  {"f": "in", "t": "21:19", "x": "как зовут то тебя?"},
  {"f": "out", "t": "21:19", "x": "В выходные занята? Какие планы?"},
  {"f": "in", "t": "21:19", "x": "пока никаких", "r": "В выходные занята? Какие планы?", "rn": "Полат"},
  {"f": "out", "t": "21:19", "x": "Полат", "r": "как зовут то тебя?", "rn": "Кира"},
  {"f": "in", "t": "21:19", "x": "меня Кира"},
  {"f": "in", "t": "21:20", "x": "но у меня написано в анкете )"},
  {"f": "in", "t": "21:20", "x": "приятно познакомиться"},
  {"f": "out", "t": "21:20", "x": "Полное имя?", "r": "меня Кира", "rn": "Кира"},
  {"f": "out", "t": "21:20", "x": "Это"},
  {"f": "out", "t": "21:22", "x": "У тебя не 173-175 рост случайно?"},
  {"f": "in", "t": "21:22", "x": "да", "r": "Полное имя?", "rn": "Полат"},
  {"f": "in", "t": "21:22", "x": "170", "r": "У тебя не 173-175 рост случайно?", "rn": "Полат"},
  {"f": "in", "t": "21:22", "x": "почти угадал"},
  {"f": "out", "t": "21:23", "x": "Го в выходные встретимся", "r": "пока никаких", "rn": "Кира"},
  {"f": "in", "t": "21:23", "x": "можно думаю", "r": "Го в выходные встретимся", "rn": "Полат"},
  {"f": "in", "t": "21:23", "x": "в субботу или в воскресенье?"},
  {"f": "out", "t": "21:24", "x": "Воскресенье наверное", "ed": 1},
  {"f": "out", "t": "21:24", "x": "Хз пока точно"},
  {"f": "out", "t": "21:25", "x": "Я отбой"},
  {"f": "out", "t": "21:25", "stk": "bye"},
  {"f": "in", "t": "21:26", "x": "хорошо"},
  {"f": "in", "t": "21:26", "x": "спокойной ночи тогда"},
  {"f": "out", "t": "21:26", "x": "Спокойной"},
];
function chatGame(script) {
  return new Promise(res => {
    const d = openPanel(`<div class="tg"><div class="hd"><div class="av"><img src="mem/kira_ava.jpg" alt="Кира"></div><div style="flex:1"><b>Кира</b><small>в сети</small></div><button class="btn small skip">⏩ быстрее</button></div><div class="body"></div><div class="ft"></div></div>`, '', false);
    const body = d.querySelector('.body'), ft = d.querySelector('.ft'); let fast = false;
    d.querySelector('.skip').onclick = e => { fast = !fast; e.target.textContent = fast ? '▶ обычно' : '⏩ быстрее'; if (fast && sendBtn) sendBtn.click(); };
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');
    const wave = () => { let s = ''; const R = rng(Math.random() * 1e6 | 0); for (let i = 0; i < 26; i++) s += `<i style="height:${20 + R() * 80}%"></i>`; return s; };
    const add = m => {
      const el = document.createElement('div');
      if (m.d) { el.className = 'msg sys'; el.textContent = m.d; }
      else if (m.sys) { el.className = 'msg sys'; el.textContent = m.sys; }
      else {
        el.className = 'msg ' + m.f + ((m.big || m.stk) && !m.r ? ' bigm' : '');
        let h = m.r ? `<div class="q"><b>${m.rn}</b>${esc(m.r)}</div>` : '';
        if (m.stk) h += `<div class="stk"><img src="stk/${m.stk}.jpg" alt="стикер"></div>`;
        else if (m.v) h += `<div class="voice"><span class="pl">▶</span><span class="wv">${wave()}</span><span class="dur">${m.v}</span></div>`;
        else if (m.big) h += `<div class="big">${m.big}</div>`;
        else if (m.res) h += `<div class="res"><b>Результаты ЕГЭ</b><div>Химия <i>95</i></div><div>Русский язык <i>86</i></div><div>Математика (база) <i>5</i></div><div>Биология <i>ждём…</i></div></div>`;
        else h += esc(m.x);
        if (m.re) h += `<span class="react">${m.re}</span>`;
        if (m.t) h += `<small>${m.ed ? 'изм. ' : ''}${m.t}${m.f === 'out' ? ' ✓✓' : ''}</small>`;
        el.innerHTML = h;
      }
      body.appendChild(el); body.scrollTop = body.scrollHeight;
      if (m.f === 'in') AU.sfx('msg');
    };
    let i = 0, sendBtn = null;
    const wait = ms => sleep(fast ? 40 : ms);
    const step = async () => {
      if (i >= script.length) { ft.innerHTML = '<button class="btn main">Закрыть чат ♡</button>'; ft.querySelector('button').onclick = () => { AU.sfx('tap'); closePanel(); res(); }; return; }
      const m = script[i];
      if (m.d || m.sys) { i++; await wait(m.sys ? 900 : 200); add(m); await wait(m.sys ? 900 : 200); return step(); }
      if (m.f === 'in') { i++; const ty = document.createElement('div'); ty.className = 'msg in typing'; ty.textContent = m.v ? 'записывает голосовое…' : 'печатает…'; body.appendChild(ty); body.scrollTop = body.scrollHeight; await wait(Math.min(2100, 750 + (m.x ? m.x.length * 22 : 900))); ty.remove(); add(m); await wait(450); return step(); }
      // исходящие — группа сообщений Полата до следующего ответа Киры
      const grp = []; while (i < script.length && script[i].f === 'out') grp.push(script[i++]);
      const first = grp[0];
      const label = first.stk ? '🙂 Отправить стикер' : first.vid ? '📎 Отправить видео' : first.v ? '🎤 Отправить голосовое' : first.big ? 'Отправить ' + first.big : esc(first.x).replace(/<br>/g, ' ') + (grp.length > 1 ? ' …' : '');
      ft.innerHTML = `<div class="inp${first.key ? ' key' : ''}"><span>${label}</span><button class="send">➤</button></div>`;
      sendBtn = ft.querySelector('.send');
      await new Promise(r => { const go = () => { sendBtn = null; AU.sfx('tap'); ft.innerHTML = ''; r(); }; ft.querySelector('.inp').onclick = go; if (fast) setTimeout(go, 60); });
      for (const m2 of grp) { add(m2); await wait(600); }
      return step();
    };
    step();
  });
}

// --- выбор угощения в кафе ---
function cafeGame() {
  return new Promise(res => {
    const items = [['☕', 'Капучино', 'd', 'Классика. Одобряю!'], ['🥛', 'Раф', 'd', 'О, раф — это нежно ♡'], ['🍋', 'Лимонад', 'd', 'Летом — самое то!'], ['🧁', 'Кекс', 's', 'В кафе «Кекс» — кекс. Логично 😄'], ['🍰', 'Чизкейк', 's', 'Чизкейк — беспроигрышный вариант'], ['🍓', 'Эклер', 's', 'Эклер? Ты знаешь толк!']];
    const pick = { d: null, s: null };
    const d = openPanel(`<h2>Кафе «Кекс» ♡</h2><p>Выбери напиток и десерт — себе и ей.</p><div class="tiles"></div><div class="say"></div><div class="row" style="justify-content:flex-end"><button class="btn main" disabled>Заказать</button></div>`, 'paper panel mg');
    const tl = d.querySelector('.tiles'), sayEl = d.querySelector('.say'), go = d.querySelector('.btn.main');
    items.forEach(([e, n, k, r]) => { const b = document.createElement('button'); b.className = 'tile'; b.innerHTML = `<span class="e">${e}</span>${n}`; b.onclick = () => { AU.sfx('pop'); tl.querySelectorAll('.tile').forEach(t => { if (t.dataset.k === k) t.style.outline = ''; }); b.style.outline = '.2em solid var(--blue)'; pick[k] = n; sayEl.textContent = '«' + r + '»'; go.disabled = !(pick.d && pick.s); }; b.dataset.k = k; tl.appendChild(b); });
    go.onclick = () => { AU.sfx('ok'); closePanel(); res(pick); };
  });
}

// --- Полат угощает Киру кофе (можно выбрать несколько позиций) ---
function coffeeGame() {
  return new Promise(res => {
    const drinks = [['☕', 'Капучино', '220'], ['🥛', 'Латте', '220'], ['🤍', 'Флэт уайт', '260'], ['🍯', 'Раф флайвер', '270'], ['🧂', 'Солёная карамель', '350'], ['💜', 'Лавандовый раф', '350'], ['🍌', 'Банановый латте', '360'], ['🍁', 'Кленовый раф', '360'], ['🎃', 'Тыквенный латте', '360'], ['🍵', 'Матча латте', '320'], ['🍫', 'Какао', '300'], ['⚫', 'Американо', '170']];
    const food = [['🍥', 'Меренговый рулет', '290'], ['🧁', 'Шоколадный кекс', '210'], ['🥪', 'Сэндвич с курицей', '340'], ['🥐', 'Круассан', '190'], ['🍰', 'Чизкейк', '320'], ['🥕', 'Морковный торт', '310'], ['🍮', 'Тирамису', '330'], ['🍓', 'Эклер', '180']];
    const d = openPanel(`<h2>Кофе для Киры ☕</h2><p>Полат угощает. Выбери всё, что хочется, и нажми «Заказать».</p><div class="tiles" style="max-height:min(46vh,17em);overflow-y:auto"></div><div class="say"></div><div class="row" style="justify-content:flex-end"><button class="btn main" disabled>Заказать</button></div>`, 'paper panel mg');
    const tl = d.querySelector('.tiles'), sayEl = d.querySelector('.say'), go = d.querySelector('.btn.main');
    const picked = new Map();
    const upd = () => { const sum = [...picked.values()].reduce((a, p) => a + +p, 0); go.disabled = !picked.size; sayEl.textContent = picked.size ? 'Выбрано: ' + [...picked.keys()].join(', ') + ' — ' + sum + ' ₽' : ''; };
    const head = t => { const h = document.createElement('div'); h.style.cssText = 'grid-column:1/-1;font-weight:800;opacity:.7;margin-top:.3em'; h.textContent = t; tl.appendChild(h); };
    const add = ([e, n, p]) => { const b = document.createElement('button'); b.className = 'tile'; b.innerHTML = `<span class="e">${e}</span>${n}<br><small style="opacity:.6">${p} ₽</small>`;
      b.onclick = () => { AU.sfx('pop'); if (picked.has(n)) { picked.delete(n); b.style.outline = ''; } else { picked.set(n, p); b.style.outline = '.2em solid var(--blue)'; } upd(); }; tl.appendChild(b); };
    head('Напитки'); drinks.forEach(add); head('Десерты и еда'); food.forEach(add);
    if (typeof dragScroll === 'function') dragScroll(tl);
    go.onclick = () => { AU.sfx('ok'); const list = [...picked.keys()]; closePanel(); res(list); };
  });
}

// --- постановочные сцены (кормление, фото) ---
function setStage(kind) {
  F.stage = kind; G.player.hidden = !!kind; G.comp.on = !kind; $('#tasks').style.visibility = kind ? 'hidden' : '';
  if (!kind) { G.player.x = G.player.tx = 600; G.comp.x = G.comp.tx = 680; }
}
function stageFx(c, t) {
  if (!F.stage) return;
  if (F.stage === 'feed') {
    const S = 330 / 1170, KL = 330 - 742 * S / 2, AW = 323 * S, AH = 711 * S;
    spr(c, 'feed_kira_only', 330, GY + 6, 330);
    spr(c, 'feed_polat', 640, GY + 8, 345);
    const am = IMG['spr/feed_alpaca.png'];
    if (am) {
      if (F.feedP) { F.ax = (F.ax ?? KL + 418 * S) + ((590 - AW) - (F.ax ?? KL + 418 * S)) * 0.08; }
      else { F.ax = (F.ax ?? KL + 418 * S) + ((KL + 418 * S) - (F.ax ?? KL + 418 * S)) * 0.08; }
      const top = GY - 10 - AH, nib = F.chew > 0 ? Math.sin(F.chew * 25) * 2 : 0;
      c.save(); c.translate(F.ax + AW / 2, top + nib);
      if (F.feedP) c.scale(-1, 1);
      c.drawImage(am, -AW / 2, 0, AW, AH); c.restore();
    }
    for (const p of (F.crumbs || [])) { p.a -= 0.02; p.x += p.vx; p.y += p.vy; p.vy += 0.15; c.globalAlpha = Math.max(0, p.a); if (p.h) heart(c, p.x, p.y, 1.3, '#f4a7b4'); else { c.fillStyle = '#e8822c'; c.fillRect(p.x, p.y, 4, 3); } c.globalAlpha = 1; }
    if (F.crumbs) F.crumbs = F.crumbs.filter(p => p.a > 0);
    if (F.chew > 0) { F.chew -= 0.03; c.font = '700 30px Caveat'; c.fillStyle = '#c0546a'; c.textAlign = 'center'; c.globalAlpha = Math.min(1, F.chew); c.fillText('хрум-хрум', F.feedP ? 520 : 430, 250 - (1 - F.chew) * 30); c.globalAlpha = 1; }
  }
  if (F.stage === 'photo') {
    spr(c, 'photo_kira', 330, GY + 6, 320);
    spr(c, 'photo_polat', 720, GY + 6, 335);
    if (F.flash > 0) { F.flash -= 0.05; c.save(); c.setTransform(K, 0, 0, K, 0, 0); c.fillStyle = `rgba(255,255,255,${Math.max(0, F.flash)})`; c.fillRect(0, 0, 960, 540); c.restore(); }
  }
}
function feedStage() {
  return new Promise(res => {
    let n = 0; F.crumbs = []; F.feedP = false;
    const box = $('#choices'); box.innerHTML = '';
    const mk = (who, label) => { const b = document.createElement('button'); b.className = 'btn' + (who === 'k' ? ' main' : ''); b.onclick = e => { e.stopPropagation(); feed(who); }; box.appendChild(b); return b; };
    const bk = mk('k'), bp = mk('p');
    const upd = () => { bk.textContent = `🥕 Кира кормит (${n}/6)`; bp.textContent = `🥕 Полат кормит (${n}/6)`; };
    const feed = who => {
      F.feedP = who === 'p'; n++; upd(); AU.sfx('pop');
      setTimeout(() => { F.chew = 1.2; const mx = F.feedP ? 585 : 380; for (let i = 0; i < 6; i++) F.crumbs.push({ x: mx, y: 285, vx: (Math.random() - .5) * 3, vy: -Math.random() * 2, a: 1, h: i % 3 === 0 }); }, F.feedP ? 450 : 150);
      if (n >= 6) { box.innerHTML = ''; setTimeout(() => { AU.sfx('item'); F.feedP = false; res(n); }, 1300); }
    };
    upd();
  });
}
function deckPhoto(who) {
  const real = scenePhoto(null, null, 0, who.startsWith('kira') ? 'photo5_kira' : 'photo5_polat'); if (real) return real;
  const c2 = document.createElement('canvas'); c2.width = 900; c2.height = 640; const c = c2.getContext('2d');
  const bg = IMG['bg/vys_deck.jpg']; if (bg) c.drawImage(bg, who.startsWith('kira') ? 260 : 700, 100, 1100, 782, 0, 0, 900, 640);
  const im = IMG['spr/' + who + '.png']; if (im) { const h = who.startsWith('kira') ? 580 : 560; const w = im.width * h / im.height; c.drawImage(im, 450 - w / 2, 640 - h + 40, w, h); }
  return c2;
}
// --- забота о Вилли: кормление в контейнере и подмена воды ---
function willyCare(mode) {
  return new Promise(res => {
    const M = fullCanvas('<div class="wtxt"></div><div class="row" style="justify-content:center;margin-top:.4em"><button class="btn main"></button></div>');
    const { c, cvs, top } = M; const bg = IMG['bg/aquarium.jpg'];
    const txt = top.querySelector('.wtxt'), btn = top.querySelector('button');
    const HOME = [430, 262], CONT = [790, 498];
    let wx = HOME[0], wy = HOME[1], wsz = 62, anim = null, water = 0, waterT = 0, pellets = [], chew = 0, lvl = 0, lvlT = 0, stream = 0, fin = false, step = 0, fed = 0, inCont = false, t = 0;
    const move = (to, sz) => new Promise(r => { anim = { from: [wx, wy, wsz], to: [...to, sz], p: 0, r }; });
    const STEPS = mode === 'feed' ? [
      ['Прошло два дня — пора кормить Вилли! Мы кормим его раз в два дня.', 'Набрать воду в контейнер', async () => { waterT = 1; await sleep(1300); }],
      ['Вода в контейнере. Теперь осторожно пересаживаем Вилли.', 'Достать Вилли из аквариума', async () => { await move(CONT, 130); inCont = true; }],
      ['Вилли в контейнере. Кормим специальным кормом!', 'Насыпать корм', async () => { fed++; for (let i = 0; i < 6; i++) pellets.push({ x: CONT[0] - 40 + Math.random() * 80, y: 380, vy: 1 + Math.random(), a: 1 }); setTimeout(() => chew = 1.2, 500); await sleep(900); if (fed < 3) return 'again'; }],
      ['Сытый Вилли! Возвращаем его домой.', 'Вернуть в аквариум', async () => { inCont = false; await move(HOME, 62); }],
    ] : [
      ['Воду меняем не полностью — только немного, чтобы Вилли было комфортно.', 'Слить немного воды', async () => { lvlT = 22; await sleep(1500); }],
      ['Теперь доливаем свежую.', 'Долить свежей воды', async () => { stream = 1; lvlT = 0; await sleep(1700); stream = 0; }],
    ];
    const show = () => { const s = STEPS[step]; txt.textContent = s[0]; btn.textContent = s[1] + (s[1] === 'Насыпать корм' ? ` (${fed}/3)` : ''); btn.disabled = false; };
    btn.onclick = async () => {
      if (fin) { M.close(); res(); return; }
      btn.disabled = true; AU.sfx('pop');
      const r = await STEPS[step][2]();
      if (r !== 'again') step++;
      if (step >= STEPS.length) { fin = true; AU.sfx('item'); txt.textContent = mode === 'feed' ? 'Вилли сыт и доволен. Следующее кормление — через два дня ♡' : 'Вода свежая, Вилли плавает довольный ♡'; btn.textContent = 'Готово ♡'; btn.disabled = false; }
      else show();
    };
    show();
    const loop = () => {
      if (!document.body.contains(cvs)) return;
      t += 1 / 60; const S = cvs.width / 960; c.setTransform(S, 0, 0, S, 0, 0);
      if (bg) c.drawImage(bg, 0, 0, 960, 540); else { c.fillStyle = '#cfd8cf'; c.fillRect(0, 0, 960, 540); }
      // уровень воды в аквариуме
      lvl += (lvlT - lvl) * 0.03;
      if (lvl > 0.5) { c.fillStyle = 'rgba(235,238,228,.55)'; c.fillRect(290, 198, 328, lvl); c.fillStyle = 'rgba(160,210,220,.8)'; c.fillRect(290, 198 + lvl, 328, 2); }
      if (stream) { c.strokeStyle = 'rgba(140,200,235,.85)'; c.lineWidth = 6; c.beginPath(); c.moveTo(560, 120); c.quadraticCurveTo(565, 160, 562, 198 + lvl); c.stroke(); for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(255,255,255,.7)'; ell(c, 550 + Math.random() * 25, 200 + lvl + Math.random() * 20, 2.5, 2.5); c.fill(); } }
      // календарь
      c.fillStyle = 'rgba(255,250,244,.92)'; rr(c, 20, 20, 250, 64, 10); c.fill();
      c.font = '700 13px Nunito, sans-serif'; c.fillStyle = INK; c.textAlign = 'left'; c.fillText('Кормление — раз в 2 дня', 32, 40);
      for (let d = 0; d < 6; d++) { const x = 32 + d * 38; c.fillStyle = d % 3 === 2 ? '#f4c6cf' : '#f1e6da'; rr(c, x, 48, 32, 28, 6); c.fill(); c.fillStyle = INK; c.textAlign = 'center'; c.font = '12px Nunito, sans-serif'; c.fillText(d % 3 === 2 ? '🐢' : '', x + 16, 67); }
      // контейнер
      waterT && (water += (1 - water) * 0.04);
      if (mode === 'feed') {
        const [cx, cy] = CONT;
        if (water > 0.02) { c.fillStyle = 'rgba(140,200,230,.55)'; const wh = 60 * water; c.fillRect(cx - 95, cy - wh, 190, wh); }
      }
      // Вилли
      if (anim) { anim.p = Math.min(1, anim.p + 0.018); const e = anim.p < .5 ? 2 * anim.p * anim.p : 1 - Math.pow(-2 * anim.p + 2, 2) / 2; wx = anim.from[0] + (anim.to[0] - anim.from[0]) * e; wy = anim.from[1] + (anim.to[1] - anim.from[1]) * e - Math.sin(anim.p * Math.PI) * 160; wsz = anim.from[2] + (anim.to[2] - anim.from[2]) * e; if (anim.p >= 1) { const r = anim.r; anim = null; r(); } }
      const fr = 1 + (anim ? Math.floor(t * 10) % 8 : Math.floor(t * 2) % 2), im = IMG['spr/willy_' + fr + '.png'];
      if (im) { const h = im.height * wsz / im.width, bob = chew > 0 ? Math.sin(chew * 30) * 2 : 0; c.drawImage(im, wx - wsz / 2, wy - h + bob, wsz, h); }
      if (mode === 'feed') { const [cx, cy] = CONT; c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 3; c.fillStyle = 'rgba(255,255,255,.18)'; rr(c, cx - 100, cy - 80, 200, 84, 12); c.fill(); c.stroke(); }
      for (const p of pellets) { p.y = Math.min(CONT[1] - 30, p.y + p.vy * 3); if (p.y >= CONT[1] - 30) p.a -= 0.01; c.globalAlpha = Math.max(0, p.a); c.fillStyle = '#8a5a2b'; ell(c, p.x, p.y, 3, 2.4); c.fill(); c.globalAlpha = 1; }
      pellets = pellets.filter(p => p.a > 0);
      if (chew > 0) { chew -= 0.02; c.globalAlpha = Math.min(1, chew); c.font = '700 30px Caveat'; c.fillStyle = '#c0546a'; c.textAlign = 'center'; c.fillText('ням-ням', CONT[0], CONT[1] - 150 - (1 - chew) * 25); c.globalAlpha = 1; }
      requestAnimationFrame(loop);
    };
    loop();
  });
}

// фото на фоне сцены; если есть настоящая фотография ph/<real>.jpg — показываем её
function scenePhoto(bgPath, who, cx, real) {
  const rp = real && IMG['ph/' + real + '.jpg']; if (rp) { const c2 = document.createElement('canvas'); c2.width = 720; c2.height = Math.round(720 * rp.height / rp.width); c2.getContext('2d').drawImage(rp, 0, 0, c2.width, c2.height); return c2; }
  if (!bgPath) return null;
  const c2 = document.createElement('canvas'); c2.width = 900; c2.height = 640; const c = c2.getContext('2d');
  const bg = IMG[bgPath]; if (bg) { const sw = bg.width * 0.47, sh = sw * 640 / 900, sx = Math.max(0, Math.min(bg.width - sw, cx / 960 * bg.width - sw / 2)); c.drawImage(bg, sx, bg.height - sh, sw, sh, 0, 0, 900, 640); }
  const im = IMG['spr/' + who + '.png']; if (im) { const h = 600, w = im.width * h / im.height; c.drawImage(im, 450 - w / 2, 640 - h + 30, w, h); }
  return c2;
}
function photoCanvas() {
  const c2 = document.createElement('canvas'); c2.width = 900; c2.height = 640; const c = c2.getContext('2d');
  const bg = IMG['bg/alpaca.jpg']; if (bg) c.drawImage(bg, 300, 120, 900, 640, 0, 0, 900, 640);
  c.fillStyle = 'rgba(255,230,200,.15)'; c.fillRect(0, 0, 900, 640);
  const im = IMG['spr/photo_kira.png']; if (im) { const h = 600, w = im.width * h / im.height; c.drawImage(im, 450 - w / 2, 640 - h + 20, w, h); }
  return c2;
}

// --- бадминтон ---
function badmintonGame() {
  return new Promise(res => {
    const M = fullCanvas('Нажимай, когда воланчик подлетает к игроку! Цель — 10 ударов подряд');
    const { c, cvs } = M; const bg = IMG['bg/summer_park.jpg'];
    const SK = 0.84, KX = 250, PX = 720, FY = 505;
    // точки ракетки (доля ширины/высоты спрайта), dir: -1 = отражён
    const P = { bk_ready: [0.85, 0.62, 1], bk_over: [0.44, 0.05, 1], bp_ready: [0.12, 0.70, 1], bp_over: [0.67, 0.05, -1], bp_lunge: [0.08, 0.38, 1] };
    const pt = (name, x) => { const im = IMG['spr/' + name + '.png']; const h = im.height * SK, w = im.width * h / im.height; let fx = P[name][0]; if (P[name][2] < 0) fx = 1 - fx; return [x - w / 2 + fx * w, FY - h + P[name][1] * h]; };
    let pose = { k: 'bk_ready', p: 'bp_ready' }, swingT = { k: 0, p: 0 };
    let side = 'p', from = pt('bk_over', KX), toKind = 'high', to = pt('bp_over', PX), q = 0, dur = 1.2, state = 'fly', hits = 0, best = 0, misses = 0, msg = '', mt = 0, done_ = false;
    pose.k = 'bk_over'; swingT.k = 0.35;
    const target = () => { if (side === 'p') { toKind = Math.random() < .5 ? 'high' : 'low'; to = pt(toKind === 'high' ? 'bp_over' : 'bp_lunge', PX); } else { toKind = Math.random() < .5 ? 'high' : 'low'; to = pt(toKind === 'high' ? 'bk_over' : 'bk_ready', KX); } };
    target();
    const hit = () => {
      if (state !== 'fly' || done_) return;
      if (q < 0.72) { AU.sfx('no'); msg = 'Рано!'; mt = 0.6; return; }
      const who = side; const nm = who === 'p' ? (toKind === 'high' ? 'bp_over' : 'bp_lunge') : (toKind === 'high' ? 'bk_over' : 'bk_ready');
      pose[who] = nm; swingT[who] = 0.4; AU.sfx('pop');
      hits++; best = Math.max(best, hits); if (hits % 5 === 0) { msg = ['Ого!', 'Класс!', 'Супер!'][hits / 5 % 3]; mt = .9; }
      from = pt(nm, who === 'p' ? PX : KX); side = who === 'p' ? 'k' : 'p'; q = 0; dur = Math.max(0.75, dur - 0.035); target();
      if (best >= 10) finish();
    };
    cvs.addEventListener('pointerdown', e => { e.preventDefault(); hit(); }); const kb = e => { if (e.key === ' ') hit(); }; addEventListener('keydown', kb);
    const finish = () => { if (done_) return; done_ = true; removeEventListener('keydown', kb); AU.sfx('item'); M.top.textContent = 'Рекорд: ' + best + ' ♡'; setTimeout(() => { M.close(); res(best); }, 1400); };
    let last = performance.now(), t = 0;
    const draw1 = (name, x) => { const im = IMG['spr/' + name + '.png']; if (!im) return; const h = im.height * SK, w = im.width * h / im.height; c.save(); c.fillStyle = 'rgba(40,30,30,.22)'; ell(c, x, FY, w * .35, 7); c.fill(); c.translate(x, FY); if (P[name][2] < 0) c.scale(-1, 1); c.drawImage(im, -w / 2, -h, w, h); c.restore(); };
    const loop = now => {
      const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt;
      for (const k of ['k', 'p']) if (swingT[k] > 0) { swingT[k] -= dt; if (swingT[k] <= 0) pose[k] = k === 'k' ? 'bk_ready' : 'bp_ready'; }
      if (state === 'fly') { q += dt / dur; if (q > 1.15) { state = 'drop'; AU.sfx('no'); misses++; msg = 'Упал! Ещё раз'; mt = 1.1; hits = 0;
        setTimeout(() => { if (misses >= 3) return finish(); side = 'p'; pose.k = 'bk_over'; swingT.k = .35; from = pt('bk_over', KX); q = 0; dur = 1.2; target(); state = 'fly'; }, 1000); } }
      c.setTransform(cvs.width / 960, 0, 0, cvs.height / 540, 0, 0);
      if (bg) c.drawImage(bg, 0, 0, 960, 540);
      draw1(pose.k, KX); draw1(pose.p, PX);
      // воланчик
      const qq = Math.min(q, 1.15), arc = toKind === 'high' ? 170 : 110;
      let bx = from[0] + (to[0] - from[0]) * qq, by = from[1] + (to[1] - from[1]) * qq - Math.sin(Math.min(qq, 1) * Math.PI) * arc;
      if (qq > 1) by += (qq - 1) * 900;
      const dx = to[0] - from[0];
      c.save(); c.translate(bx, by); c.rotate(dx > 0 ? (qq < .5 ? -0.5 : 0.5) : Math.PI + (qq < .5 ? 0.5 : -0.5));
      c.beginPath(); c.moveTo(4, 0); c.lineTo(-12, -7); c.lineTo(-12, 7); c.closePath(); fs(c, '#fff', '#555', 1.2); ell(c, 5, 0, 4, 4); fs(c, '#e8737f', '#555', 1); c.restore();
      // подсветка момента удара
      if (state === 'fly' && q > 0.72 && q < 1.08) { c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 3; ell(c, to[0], to[1], 26 + Math.sin(t * 20) * 3, 26 + Math.sin(t * 20) * 3); c.stroke(); }
      c.font = '800 26px Nunito'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.lineWidth = 4; c.strokeStyle = 'rgba(60,40,50,.6)'; const txt = 'Удары: ' + hits + '   Рекорд: ' + best; c.strokeText(txt, 480, 100); c.fillText(txt, 480, 100);
      if (mt > 0) { mt -= dt; c.globalAlpha = Math.max(0, mt); c.font = '700 46px Caveat'; c.fillStyle = '#c0546a'; c.fillText(msg, 480, 170); c.globalAlpha = 1; }
      if (OV.contains(cvs)) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  });
}

// --- кормим альпак ---
function alpacaGame() {
  return new Promise(res => {
    const M = fullCanvas('Нажимай на альпак, чтобы покормить их 🦙 (нужно 8 угощений)');
    const { c, cvs } = M; const bg = IMG['bg/alpaca.jpg'];
    const al = [[230, 300], [470, 230], [640, 260], [760, 380], [560, 120]].map(([x, y]) => ({ x, y, f: 0 }));
    let fed = 0, fx = [], doneF = false;
    cvs.addEventListener('pointerdown', e => { const [x, y] = toLocal(e); let best = null, bd = 140; for (const a of al) { const d = Math.hypot(a.x - x, a.y - y); if (d < bd) { bd = d; best = a; } }
      if (best && !doneF) { fed++; best.f = 1; AU.sfx('pop'); for (let i = 0; i < 6; i++) fx.push({ x: best.x, y: best.y - 20, vx: (Math.random() - .5) * 120, vy: -80 - Math.random() * 80, a: 1, k: i % 2 }); if (fed >= 8) { doneF = true; AU.sfx('item'); M.top.textContent = 'Все сыты и довольны! ♡'; setTimeout(() => { M.close(); res(fed); }, 1300); } } });
    let last = performance.now(), t = 0;
    const loop = now => { const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt;
      c.setTransform(cvs.width / 960, 0, 0, cvs.height / 540, 0, 0); if (bg) c.drawImage(bg, 0, 0, 960, 540);
      for (const a of al) { if (a.f > 0) a.f -= dt; else { ell(c, a.x, a.y - 30 + Math.sin(t * 3 + a.x) * 4, 16, 12); fs(c, 'rgba(255,255,255,.85)', '#4b3b3f', 2); c.font = '18px serif'; c.textAlign = 'center'; c.fillText('🌾', a.x, a.y - 24 + Math.sin(t * 3 + a.x) * 4); } }
      fx = fx.filter(p => (p.a -= dt * .8) > 0); for (const p of fx) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 120 * dt; c.globalAlpha = p.a; if (p.k) heart(c, p.x, p.y, 1.4, '#f4a7b4'); else { c.font = '20px serif'; c.fillText('🥕', p.x, p.y); } c.globalAlpha = 1; }
      c.font = '800 26px Nunito'; c.fillStyle = '#fff'; c.strokeStyle = 'rgba(60,40,50,.6)'; c.lineWidth = 4; c.textAlign = 'center'; c.strokeText('Угощений: ' + fed + ' / 8', 480, 520); c.fillText('Угощений: ' + fed + ' / 8', 480, 520);
      if (OV.contains(cvs)) requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  });
}

// --- фото со сцены ---
function snapPhoto(caption) {
  return new Promise(res => {
    AU.sfx('ok');
    const src0 = snapPhoto.src; let url = ''; try { url = (src0 || cv).toDataURL('image/jpeg', 0.85); } catch (e) { url = ''; } snapPhoto.src = null;
    const d = openPanel(`<div style="position:absolute;inset:0;background:#fff;animation:flash .5s ease-out forwards"></div><div style="text-align:center"><div style="display:inline-block;background:#fff;padding:.6em .6em 2.2em;box-shadow:0 .4em 1.4em rgba(0,0,0,.4)">${url ? `<img src="${url}" style="max-width:26em;max-height:19em;width:auto;height:auto;display:block">` : '<div class="phslot" style="width:26em;max-height:19em;overflow:hidden"></div>'}<div class="hand" style="font-size:1.6em;margin-top:.3em">${caption}</div></div><div style="margin-top:.8em"><button class="btn main" style="margin:auto">Сохранить ♡</button></div></div>`, '');
    const slot = d.querySelector('.phslot'); if (slot && src0) { src0.style.width = '100%'; src0.style.display = 'block'; slot.appendChild(src0); }
    d.querySelector('button').onclick = () => { AU.sfx('tap'); closePanel(); res(); };
  });
}

// --- электричка в Мержаново ---
function trainRide(title = 'Электричка Ростов → Мержаново 🚆', bgs = ['bg/field1.jpg', 'bg/field2.jpg'], TB = 474, cap = 'Вдвоём — в Мержаново, к Азовскому морю', back = false) {
  return new Promise(res => {
    const M = fullCanvas(title);
    const { c, cvs } = M; let t = 0, last = performance.now(), fin = false;
    cvs.addEventListener('pointerdown', () => { if (t > 2 && !fin) { fin = true; M.close(); res(); } });
    // бесшовная панорама из двух фонов с полями
    const b1 = IMG[bgs[0]], b2 = IMG[bgs[1]], tr = IMG['spr/train_side.png'];
    const BW = 960, OV = 220, P = BW * 2 - OV * 2, pano = document.createElement('canvas'); pano.width = P; pano.height = 540;
    const pc = pano.getContext('2d');
    const fadeDraw = (img, x) => { const t2 = document.createElement('canvas'); t2.width = BW; t2.height = 540; const tc = t2.getContext('2d'); tc.drawImage(img, 0, 0, BW, 540);
      const g = tc.createLinearGradient(0, 0, BW, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(OV / BW, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,1)');
      tc.globalCompositeOperation = 'destination-in'; tc.fillStyle = g; tc.fillRect(0, 0, BW, 540); pc.drawImage(t2, x, 0); };
    if (b1 && b2) { pc.drawImage(b2, -(BW - OV), 0, BW, 540); fadeDraw(b1, 0); fadeDraw(b2, BW - OV); }
    const TW = 1000, TH = tr ? tr.height * TW / tr.width : 240;
    const loop = now => { const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt;
      c.setTransform(cvs.width / 960, 0, 0, cvs.height / 540, 0, 0);
      // разгон в начале, замедление в конце
      const speed = 420 * Math.min(1, t / 1.5) * (t > 7 ? Math.max(0.2, 1 - (t - 7)) : 1);
      F.trainOff = (F.trainOff || 0) + speed * dt;
      const x0 = -(F.trainOff % P);
      if (back) { const xb = (F.trainOff % P); c.drawImage(pano, xb, 0); c.drawImage(pano, xb - P, 0); } else { c.drawImage(pano, x0, 0); c.drawImage(pano, x0 + P, 0); }
      if (tr) {
        // поезд въезжает слева и останавливается в кадре
        const tx = -TW + Math.min(1, t / 2.2) ** 0.6 * (TW + (930 - TW));
        const bob = Math.sin(t * 22) * 0.8 + Math.sin(t * 5.3) * 0.6;
        if (back) { c.save(); c.translate(960, 0); c.scale(-1, 1); c.drawImage(tr, tx, TB - TH + bob, TW, TH); c.restore(); } else c.drawImage(tr, tx, TB - TH + bob, TW, TH);
        // стук колёс — лёгкая тень под составом
        c.fillStyle = 'rgba(30,25,25,.25)'; c.fillRect(back ? 960 - tx - TW + 10 : tx + 10, TB - 2, TW - 20, 5);
      }
      c.font = '700 40px Caveat'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.lineWidth = 4; c.strokeStyle = 'rgba(60,40,50,.45)';
      c.strokeText(cap, 480, 80); c.fillText(cap, 480, 80);
      if (t > 2) { c.font = '15px Nunito'; c.fillText('нажми, чтобы приехать', 480, 525); }
      if (t > 8.5 && !fin) { fin = true; M.close(); res(); }
      if (OV_.contains(cvs)) requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  });
}
const OV_ = OV;

// --- Ozon: покупки для дома ---
function ozonGame() {
  return new Promise(res => {
    const CAT = { 'Посуда': [['🍽️', 'Набор тарелок', 1290], ['☕', 'Две кружки', 690], ['🍳', 'Сковорода', 1490], ['🥄', 'Столовые приборы', 990], ['🥗', 'Салатник', 450]],
      'Бытовая химия': [['🧴', 'Средство для посуды', 189], ['🧽', 'Губки', 149], ['🧺', 'Порошок для стирки', 599], ['🧻', 'Бумажные полотенца', 239], ['🫧', 'Средство для пола', 279]],
      'Для уюта': [['🕯️', 'Свеча', 390], ['🖼️', 'Рамки для фото', 690], ['🪴', 'Цветок в горшке', 520], ['🛋️', 'Подушка', 790], ['🌸', 'Ароматизатор для дома', 450]],
      'Ванная и техника': [['🤖', 'Робот-пылесос', 8000], ['💐', 'Искусственные цветы в ванную', 590], ['🧼', 'Дозатор для мыла', 350], ['🛁', 'Коврик для ванной', 690], ['🌙', 'Ночник', 890]] };
    const cart = {}; let tab = 'Посуда';
    const SAY = ['Это точно нужно!', 'Беру!', 'О, какое милое…', 'Без этого никак 😄', 'В корзину!'];
    const d = openPanel(`<div style="width:36em;max-width:94%;background:#fff;border-radius:1em;overflow:hidden;box-shadow:0 .4em 1.4em rgba(0,0,0,.35)">
      <div style="background:#005bff;color:#fff;padding:.6em 1em;display:flex;justify-content:space-between;align-items:center"><b style="font-size:1.3em;letter-spacing:.02em">ozon</b><span class="cnt">🛒 0</span></div>
      <div class="tabs" style="display:flex;gap:.4em;padding:.6em .8em 0"></div>
      <div class="tiles" style="grid-template-columns:repeat(5,1fr);padding:0 .8em"></div>
      <div class="say" style="padding:0 1em"></div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:.4em 1em .9em"><span class="sum" style="font-weight:800"></span><button class="btn main go" disabled>Оформить заказ</button></div></div>`, '');
    const tabs = d.querySelector('.tabs'), tl = d.querySelector('.tiles'), go = d.querySelector('.go');
    const upd = () => { const n = Object.keys(cart).length, sum = Object.values(cart).reduce((a, b) => a + b, 0); d.querySelector('.cnt').textContent = '🛒 ' + n; d.querySelector('.sum').textContent = n ? `Итого: ${sum.toLocaleString('ru')} ₽` : 'Выбери хотя бы по одной вещи из каждого раздела';
      const ok = Object.keys(CAT).every(k => CAT[k].some(i => cart[i[1]])); go.disabled = !ok; };
    const render = () => {
      tabs.innerHTML = ''; Object.keys(CAT).forEach(k => { const b = document.createElement('button'); b.className = 'btn small' + (k === tab ? ' main' : ''); b.textContent = k + (CAT[k].some(i => cart[i[1]]) ? ' ✓' : ''); b.onclick = () => { tab = k; AU.sfx('tap'); render(); }; tabs.appendChild(b); });
      tl.innerHTML = ''; CAT[tab].forEach(([e, n, p]) => { const b = document.createElement('button'); b.className = 'tile'; if (cart[n]) b.style.outline = '.2em solid #005bff'; b.innerHTML = `<span class="e">${e}</span>${n}<br><small style="color:#005bff">${p} ₽</small>`;
        b.onclick = () => { if (cart[n]) delete cart[n]; else { cart[n] = p; d.querySelector('.say').textContent = 'Кира: «' + SAY[Math.floor(Math.random() * SAY.length)] + '»'; } AU.sfx('pop'); render(); }; tl.appendChild(b); });
      upd(); };
    render();
    go.onclick = () => { AU.sfx('item'); d.querySelector('.say').textContent = 'Заказ оформлен ✓'; go.disabled = true; setTimeout(() => { closePanel(); res(cart); }, 1000); };
  });
}

// --- вид с «Высоцкого» ---
function skyView() {
  return new Promise(res => {
    const M = fullCanvas('Екатеринбург с высоты ✨');
    const { c, cvs } = M; let t = 0, last = performance.now(), fin = false;
    cvs.addEventListener('pointerdown', () => { if (t > 1.5 && !fin) { fin = true; M.close(); res(); } });
    const R = rng(9), B = Array.from({ length: 70 }, () => ({ x: R() * 1000, w: 14 + R() * 40, h: 30 + R() * 150, row: R() < .5 ? 0 : 1 }));
    const loop = now => { const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt;
      c.setTransform(cvs.width / 960, 0, 0, cvs.height / 540, 0, 0);
      sky(c, 960, 540, [[0, '#6d74b0'], [.45, '#e7a3a8'], [.7, '#f6c79c'], [1, '#f3d5b5']]);
      c.fillStyle = '#ffe2a8'; ell(c, 700, 260, 34, 34); c.fill();
      const drift = t * 6;
      for (const b of B) { const x = (b.x - drift * (b.row ? 1.5 : 1)) % 1000, y = b.row ? 470 : 400; c.fillStyle = b.row ? 'rgba(70,60,100,.85)' : 'rgba(110,95,140,.6)'; c.fillRect(x - 20, y - b.h, b.w, b.h + 100);
        c.fillStyle = 'rgba(255,220,150,.75)'; for (let wy = y - b.h + 6; wy < y; wy += 10) for (let wx = x - 16; wx < x - 20 + b.w - 4; wx += 8) if ((wx * 7 + wy * 3) % 5 < 2) c.fillRect(wx, wy, 3, 4); }
      c.strokeStyle = 'rgba(160,190,220,.8)'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 430); c.quadraticCurveTo(480, 400 + Math.sin(t) * 3, 960, 440); c.stroke();
      // стекло смотровой площадки
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; for (let x = 0; x < 960; x += 240) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 540); c.stroke(); }
      c.fillStyle = 'rgba(40,40,60,.55)'; c.fillRect(0, 500, 960, 40);
      spr(c, 'kira5_34', 420, 560, 200, true); spr(c, 'polat5_34', 520, 560, 220, true);
      c.font = '700 40px Caveat'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText('Весь город как на ладони', 480, 80);
      if (t > 1.5) { c.font = '15px Nunito'; c.fillText('нажми, чтобы спуститься', 480, 130); }
      if (t > 9 && !fin) { fin = true; M.close(); res(); }
      if (OV.contains(cvs)) requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  });
}

// --- Кира рассказывает решётчатую кость, Полат проверяет ---
function anatomyQuiz() {
  const CARDS = [
    { t: 'Решётчатая кость (Os ethmoidale)', x: 'Относится к мозговому отделу черепа, но участвует в образовании полости носа и глазниц. Состоит из трёх частей: <i>решётчатой пластинки</i>, <i>перпендикулярной пластинки</i> и парного ____.', a: ['решётчатого лабиринта', 'клиновидного гребня', 'слёзного отростка'] },
    { t: 'Решётчатая пластинка (Lamina cribrosa)', x: 'Непарная, лежит горизонтально. Пронизана <i>решётчатыми отверстиями</i> для обонятельных нервов. Над пластинкой возвышается ____.', a: ['петушиный гребень (Crista galli)', 'крючковидный отросток', 'перпендикулярная пластинка'] },
    { t: 'Перпендикулярная пластинка (Lamina perpendicularis)', x: 'Непарная, идёт вертикально по средней линии вниз от решётчатой пластинки и образует ____.', a: ['верхнюю часть костной перегородки носа', 'медиальную стенку глазницы', 'дно передней черепной ямки'] },
    { t: 'Решётчатый лабиринт', x: 'Состоит из <i>решётчатых ячеек</i>: передних, средних и задних. Стенка, обращённая в глазницу, — <i>глазничная пластинка</i>. Из-за хрупкости её называют ____.', a: ['бумажной (Lamina papyracea)', 'петушиной', 'решётчатой'] },
    { t: 'Носовые раковины', x: 'На лабиринте две носовые раковины: ____. От средней раковины отходит <i>крючковидный отросток</i>, рядом — <i>полулунная расщелина</i>.', a: ['верхняя и средняя', 'средняя и нижняя', 'верхняя и нижняя'] },
  ];
  return new Promise(res => {
    let i = 0;
    const d = openPanel(`<div class="prog" style="display:flex;gap:.3em;margin-bottom:.6em"></div><h2 class="tt" style="font-family:Nunito;font-size:1.25em;font-weight:800"></h2><p class="xx" style="font-size:1.05em;line-height:1.45"></p><div class="row opts" style="flex-direction:column;align-items:stretch"></div><div class="say"></div>`, 'paper panel mg');
    const show = () => {
      const c = CARDS[i];
      d.querySelector('.prog').innerHTML = CARDS.map((_, k) => `<i style="flex:1;height:.3em;border-radius:1em;background:${k < i ? '#56c2cf' : k === i ? '#9fdde4' : '#ddd'}"></i>`).join('');
      d.querySelector('.tt').innerHTML = `<span style="background:#c4ecef;color:#2a9aa8;padding:0 .2em">${c.t}</span>`;
      d.querySelector('.xx').innerHTML = c.x.replace(/<i>/g, '<b style="color:#3bb0be">').replace(/<\/i>/g, '</b>').replace('____', '<span class="gap" style="border-bottom:.15em solid #3bb0be;padding:0 1.5em">&nbsp;</span>');
      d.querySelector('.say').textContent = 'Кира рассказывает… Подскажи, что дальше:';
      const o = d.querySelector('.opts'); o.innerHTML = '';
      [...c.a].sort(() => Math.random() - .5).forEach(a => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = a;
        b.onclick = () => { if (a === c.a[0]) { AU.sfx('ok'); d.querySelector('.gap').innerHTML = `<b style="color:#3bb0be">${a}</b>`; o.innerHTML = ''; d.querySelector('.say').textContent = ['Кира: «Точно! Дальше…»', 'Кира: «Да-да, вспомнила!»', 'Кира: «Ага, всё правильно»'][i % 3];
          setTimeout(() => { i++; if (i < CARDS.length) show(); else { closePanel(); res(); } }, 1300); }
          else { AU.sfx('no'); b.disabled = true; d.querySelector('.say').textContent = 'Кира: «Нет-нет, подожди… это не то»'; } };
        o.appendChild(b); });
    };
    show();
  });
}

// --- заказ в фудмолле ---
function orderGame() {
  return new Promise(res => {
    const items = [['🍜', 'Том ям', 'k'], ['🧋', 'Бабл ти', 'k'], ['🍗', 'Курица терияки с рисом', 'p'], ['🍋', 'Лимонад', 'p'], ['🍕', 'Пицца', 0], ['🍣', 'Роллы', 0], ['🍔', 'Бургер', 0], ['☕', 'Капучино', 0]].sort(() => Math.random() - .5);
    let got = 0;
    const d = openPanel(`<h2>Наш обычный заказ</h2><p>Выбери, что всегда берут Кира и Полат.</p><div class="tiles" style="grid-template-columns:repeat(4,1fr)"></div><div class="say"></div>`, 'paper panel mg');
    const tl = d.querySelector('.tiles'), sy = d.querySelector('.say');
    items.forEach(([e, n, who]) => { const b = document.createElement('button'); b.className = 'tile'; b.innerHTML = `<span class="e">${e}</span>${n}`;
      b.onclick = () => { if (who) { AU.sfx('pop'); b.classList.add('ok'); got++; sy.textContent = who === 'k' ? 'Кира: «' + n + ' — обязательно!»' : 'Полат: «' + n + ' — как всегда»';
        if (got === 4) { AU.sfx('ok'); setTimeout(() => { closePanel(); res(); }, 1100); } }
        else { AU.sfx('no'); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); sy.textContent = 'Кира: «Нет-нет, мы же всегда берём одно и то же 😄»'; } };
      tl.appendChild(b); });
  });
}

// --- сборы чемодана ---
function packGame() {
  return new Promise(res => {
    const items = [
      ['👕', 'Одежда', 1], ['📄', 'Документы', 1], ['🔌', 'Зарядки', 1], ['🧣', 'Тёплые вещи', 1, 'На Урале пригодится!'], ['🪥', 'Зубные щётки', 1], ['📚', 'Учебники по биологии', 1],
      ['🏋️', 'Гантели', 0, 'Гантели? В чемодан? Купим на месте 😄'], ['🍉', 'Арбуз', 0, 'Арбуз до Екатеринбурга не доедет…'], ['🛋️', 'Диван', 0, 'Диван в чемодан не влезет. Кира проверяла.'], ['🐢', 'Черепаха', 0, 'Вилли появится в нашей истории чуть позже 😉'], ['🎄', 'Ёлка', 0, 'Сейчас август! Рановато.'], ['🦩', 'Надувной фламинго', 0, 'Фламинго остаётся охранять Ростов.'],
    ].sort(() => Math.random() - .5);
    const need = items.filter(i => i[2]).length; let got = 0;
    const d = openPanel(`<h2>Собираем чемодан 🧳</h2><p>Отметь всё, что нужно для переезда. Лишнее — не бери!</p><div class="tiles"></div><div class="bar"><i></i></div><div class="say"></div>`, 'paper panel mg');
    const tl = d.querySelector('.tiles'), bar = d.querySelector('.bar i'), sayEl = d.querySelector('.say');
    items.forEach(([e, n, ok, r]) => { const b = document.createElement('button'); b.className = 'tile'; b.innerHTML = `<span class="e">${e}</span>${n}`; b.onclick = () => {
      if (ok) { AU.sfx('pop'); b.classList.add('ok'); got++; bar.style.width = (got / need * 100) + '%'; sayEl.textContent = r ? '«' + r + '»' : '✓ ' + n + ' — в чемодане'; if (got === need) { AU.sfx('ok'); sayEl.textContent = 'Чемодан собран! Даже застегнулся с первого раза ♡'; setTimeout(() => { closePanel(); res(); }, 1400); } }
      else { AU.sfx('no'); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); sayEl.textContent = '«' + r + '»'; }
    }; tl.appendChild(b); });
  });
}

// --- маршрут на карте ---
function routeGame(back) {
  return new Promise(res => {
    const PTS = [[275, 690], [458, 618], [543, 600], [648, 491], [716, 476], [830, 476], [948, 437], [1016, 422], [1165, 373], [1215, 378], [1318, 322], [1418, 280]];
    const pts = back ? [...PTS].reverse() : PTS;
    const d = openPanel(`<h2>${back ? 'Екатеринбург → Ростов-на-Дону' : 'Ростов-на-Дону → Екатеринбург'}</h2><div style="position:relative;width:40em;max-width:100%;margin:.3em auto"><img src="cg/route_map.jpg" style="width:100%;display:block;border-radius:.6em"><svg viewBox="0 0 1774 887" style="position:absolute;inset:0;width:100%;height:100%"><polyline id="rt" points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#e8737f" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity="0"/><g id="pl"><image href="cg/plane.png" x="-141" y="-77" width="283" height="154"/></g></svg></div><div class="say" style="text-align:center">${back ? 'Домой. Вместе.' : 'Новый город ждёт ✈'}</div><div class="row" style="justify-content:center"><button class="btn main">Полетели ✈</button></div>`, 'paper panel mg');
    const path = d.querySelector('#rt'), pl = d.querySelector('#pl'), btn = d.querySelector('button');
    const L = path.getTotalLength();
    const place = p => { const a = path.getPointAtLength(L * p), b = path.getPointAtLength(Math.min(L, L * p + 2)), ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI, sc = .42 * (1 + Math.sin(p * Math.PI) * .3), left = b.x < a.x; pl.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${left ? ang + 162 : ang + 18}) scale(${left ? -sc : sc} ${sc})`); };
    place(0); path.setAttribute('stroke-dasharray', L); path.setAttribute('stroke-dashoffset', L);
    btn.onclick = () => {
      btn.disabled = true; AU.sfx('ok'); path.setAttribute('opacity', '.9'); let p = 0;
      const tick = () => { p = Math.min(1, p + 0.005); place(p); path.setAttribute('stroke-dashoffset', L * (1 - p)); if (p < 1) requestAnimationFrame(tick); else { d.querySelector('.say').textContent = back ? 'Снова дома. Вместе ♡' : 'Новый город. Новая глава. Вместе ♡'; AU.sfx('item'); btn.textContent = 'Дальше'; btn.disabled = false; btn.onclick = () => { closePanel(); res(); }; } };
      tick();
    };
  });
}

// --- Reels вечером ---
function reelsGame() {
  return new Promise(res => {
    const reels = [['reels2_1.jpg', 'Кира: «Смотри, лыси жопи танцуют!»\nПолат смеётся.'], ['reels2_2.jpg', 'Кира: «Викторина! Ну, это легко — Рим»\nПолат: «Конечно, Рим»'], ['reels2_3.jpg', 'Полат: «Орёл, смотри, какой довольный!»\nКира: «Самый счастливый Орёл на свете ♡»'], ['reels2_4.jpg', 'Полат: «Смотри, это Вилли, пока нас нет дома»\nКира: «Теперь понятно, куда пропадает сыр»']];
    let i = 0;
    const d = openPanel(`<div style="display:flex;gap:1.4em;align-items:center"><div style="height:23em;width:12.9em;background:#000;border-radius:.6em;overflow:hidden;box-shadow:0 .3em .8em rgba(0,0,0,.35);flex:none"><img class="scr" alt="" style="height:100%;width:100%;object-fit:cover;display:block"></div><div style="width:15em"><h2>Вечер с Reels 📱</h2><div class="say" style="min-height:3.4em;white-space:pre-line"></div><div class="row"><button class="btn main">Листать ▶</button></div><p style="font-size:.8em;opacity:.7;margin-top:.8em">Домашние вечера — тоже приключение ♡</p></div></div>`, 'paper panel');
    const scr = d.querySelector('.scr'), sayEl = d.querySelector('.say'), b = d.querySelector('.btn');
    const pre = reels.map(r => { const im = new Image(); im.src = 'cg/' + r[0]; return im; });
    let tt = null;
    scr.onerror = () => { if (!scr.dataset.r) { scr.dataset.r = 1; scr.src = 'cg/' + reels[i][0] + '?r=' + Date.now(); } };
    const show = () => { clearTimeout(tt); sayEl.textContent = ''; scr.dataset.r = ''; scr.src = 'cg/' + reels[i][0];
      tt = setTimeout(() => sayEl.textContent = reels[i][1], 350); };
    show();
    b.onclick = () => { AU.sfx('pop'); i++; if (i < reels.length) { show(); if (i === reels.length - 1) b.textContent = 'Всё, спать ♡'; } else { closePanel(); res(); } };
  });
}

// --- открытка ---
// фирменное «Спасибо, Писи»
async function thanksPisi() {
  face(he, she.x); face(she, he.x);
  await say('she', 'Спасибо, Писи ♡', 'love');
  await say('he', 'Пожалуйста, Писи ♡', 'happy'); await narr('Полат улыбается и целует Киру ♡');
  PART.rise(she.x + 40, 260, 2);
}
// открытка, нарисованная Кирой
function cardView(src, caption) {
  return new Promise(res => {
    const d = openPanel(`<div style="text-align:center"><div style="display:inline-block;background:#fff;padding:.6em;box-shadow:0 .4em 1.4em rgba(0,0,0,.35);transform:scale(.6);opacity:0;transition:transform .6s,opacity .6s" class="pc"><img src="${src}" style="max-height:19em;width:auto;display:block"></div><p class="say" style="margin:.6em 0 .2em">${caption}</p><div class="row" style="justify-content:center"><button class="btn main">Сохранить ♡</button></div></div>`, 'paper panel');
    setTimeout(() => { const p = d.querySelector('.pc'); p.style.transform = 'scale(1)'; p.style.opacity = 1; }, 50);
    d.querySelector('button').onclick = () => { AU.sfx('tap'); closePanel(); res(); };
  });
}
function postcardView() {
  return new Promise(res => {
    const d = openPanel(`<div style="text-align:center"><canvas width="640" height="420" style="width:26em;height:17em;border-radius:.5em;box-shadow:0 .2em .8em rgba(0,0,0,.25)"></canvas><p class="hand" style="font-size:1.4em;margin:.5em 0">Нарисовала сама. Специально для тебя ♡</p><button class="btn main" style="margin:auto">Сохранить ♡</button></div>`, 'paper panel');
    const c = d.querySelector('canvas').getContext('2d');
    c.fillStyle = '#fde9e4'; c.fillRect(0, 0, 640, 420);
    c.strokeStyle = '#e8a5a5'; c.lineWidth = 6; c.setLineDash([14, 10]); c.strokeRect(16, 16, 608, 388); c.setLineDash([]);
    c.save(); c.translate(-30, 60); drawMicra(c, 250, 280, 1.15, {}); c.restore();
    drawWilly(c, 480, 330, 1.6, { t: 0 });
    for (let k = 0; k < 9; k++) heart(c, 60 + k * 66, 60 + (k % 2) * 20, 1.6, ['#e8737f', '#f6c3a8', '#8fb3df'][k % 3]);
    c.font = '700 46px Caveat'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('Для моего любимого ♡', 320, 150);
    d.querySelector('button').onclick = () => { AU.sfx('tap'); closePanel(); res(); };
  });
}

// --- полноэкранная мини-игра на canvas ---
function fullCanvas(topHtml) {
  const d = openPanel(`<canvas></canvas><div class="top paper">${topHtml}</div>`, 'fullmg');
  OV.style.background = '#000';
  const cvs = d.querySelector('canvas'); cvs.width = cv.width; cvs.height = cv.height;
  return { d, cvs, c: cvs.getContext('2d'), top: d.querySelector('.top'), close() { OV.style.background = ''; closePanel(); } };
}

// --- поездка на Micra ---
function driveGame() {
  return new Promise(res => {
    const M = fullCanvas('Нажимай, чтобы перестраиваться. Собирай ♡, объезжай люки и конусы!');
    const { c, cvs } = M; const lanes = [458, 524]; let lane = 1, ly = lanes[1], t = 0, dist = 0, hearts = 0, splash = 0, objs = [], spawn = 1.0, fin = false, msgT = 0, msg = '';
    const strip = IMG['bg/drive_strip.jpg'], persp = IMG['bg/road_persp.jpg'], car = IMG['spr/car_side.png'], carB = IMG['spr/car_back.png'];
    const INTRO = 2.2, END = 24;
    const tap = e => { e.preventDefault(); if (t > INTRO) { lane = 1 - lane; AU.sfx('pop'); } };
    cvs.addEventListener('pointerdown', tap);
    const kb = e => { if (['ArrowUp', 'ArrowDown', ' ', 'w', 's'].includes(e.key) && t > INTRO) { lane = 1 - lane; AU.sfx('pop'); } }; addEventListener('keydown', kb);
    let lastT = performance.now();
    const drawCone = (C, x, y, s) => { C.fillStyle = '#f07a2a'; C.beginPath(); C.moveTo(x - 16 * s, y); C.lineTo(x, y - 46 * s); C.lineTo(x + 16 * s, y); C.closePath(); C.fill(); C.fillStyle = '#fff'; C.fillRect(x - 9 * s, y - 28 * s, 18 * s, 7 * s); C.fillStyle = '#c95a17'; C.fillRect(x - 22 * s, y - 4 * s, 44 * s, 6 * s); };
    const loop = now => {
      if (!OV.contains(cvs)) { removeEventListener('keydown', kb); return; }
      const dt = Math.min(.05, (now - lastT) / 1000); lastT = now; t += dt;
      const C = c; C.setTransform(cvs.width / 960, 0, 0, cvs.height / 540, 0, 0);
      if (t < INTRO) {
        if (persp) C.drawImage(persp, 0, 0, persp.width, persp.width * 540 / 960, 0, 0, 960, 540);
        const k = 1 - t / INTRO * 0.45, w = 260 * k;
        if (carB) C.drawImage(carB, 480 - w / 2 - 20 + t * 15, 520 - (1 - k) * 120 - w * carB.height / carB.width, w, w * carB.height / carB.width);
        C.font = '700 64px Caveat'; C.textAlign = 'center'; C.fillStyle = '#fff'; C.globalAlpha = Math.min(1, t * 2); C.fillText('Поехали! 🚙', 480, 120); C.globalAlpha = 1;
        requestAnimationFrame(loop); return;
      }
      const tt = t - INTRO, sp = 360; dist += sp * dt;
      ly += (lanes[lane] - ly) * Math.min(1, dt * 10);
      spawn -= dt; if (spawn < 0 && tt < END - 3) { spawn = 0.85 + Math.random() * 0.6; const r = Math.random(); objs.push({ x: 1040, lane: Math.random() < .5 ? 0 : 1, kind: r < .35 ? 'puddle' : r < .62 ? 'cone' : 'heart', hit: false }); }
      objs.forEach(o => o.x -= sp * dt); objs = objs.filter(o => o.x > -100);
      const curLane = Math.abs(ly - lanes[0]) < Math.abs(ly - lanes[1]) ? 0 : 1;
      objs.forEach(o => { if (!o.hit && o.lane === curLane && Math.abs(o.x - 250) < 95) { o.hit = true; if (o.kind === 'heart') { hearts++; AU.sfx('ok'); msg = '+♡'; } else { splash++; AU.sfx('no'); msg = o.kind === 'cone' ? ['Ой, конус!', 'Аккуратнее!'][splash % 2] : ['Плюх!', 'Ой, люк!', 'Ну вот, ещё грязи'][splash % 3]; } msgT = 1; } });
      if (strip) { const W = strip.width, off = (dist * 0.9) % W; C.drawImage(strip, off, 0, Math.min(960, W - off), 540, 0, 0, Math.min(960, W - off), 540); if (W - off < 960) C.drawImage(strip, 0, 0, 960 - (W - off), 540, W - off, 0, 960 - (W - off), 540); }
      const drawObj = o => { const y = lanes[o.lane], s = o.lane ? 1 : 0.82; if (o.hit && o.kind !== 'puddle') return; if (o.kind === 'puddle') { const mh = IMG['spr/manhole.png']; if (mh) { const w = 110 * s, h = 30 * s; C.drawImage(mh, o.x - w / 2, y - 6 - h / 2, w, h); } else { ell(C, o.x, y - 6, 50 * s, 11 * s); C.fillStyle = 'rgba(60,50,45,.85)'; C.fill(); } } else if (o.kind === 'cone') drawCone(C, o.x, y, s); else heart(C, o.x, y - 60 * s, 2.2 * s, '#e8737f'); };
      const drawCar = () => { if (!car) return; const s = 0.82 + (ly - lanes[0]) / (lanes[1] - lanes[0]) * 0.18, w = 300 * s, h = w * car.height / car.width, bob = Math.sin(t * 18) * 1.2; C.save(); C.translate(250, ly + bob); C.scale(-1, 1); C.drawImage(car, -w / 2, -h, w, h); C.restore(); };
      objs.filter(o => o.lane === 0).forEach(drawObj); if (curLane === 0) drawCar();
      objs.filter(o => o.lane === 1).forEach(drawObj); if (curLane === 1) drawCar();
      C.fillStyle = 'rgba(255,250,244,.85)'; rr(C, 16, 56, 120, 64, 10); C.fill();
      C.font = '800 22px Nunito'; C.fillStyle = INK; C.textAlign = 'left'; C.fillText('♡ ' + hearts, 30, 82); C.fillText('⚠ ' + splash, 30, 110);
      rr(C, 360, 70, 240, 12, 6); fs(C, '#fff', INK, 2); rr(C, 360, 70, 240 * Math.min(1, tt / END), 12, 6); fs(C, '#8fb3df', null);
      if (msgT > 0) { msgT -= dt; C.globalAlpha = Math.max(0, msgT); C.font = '700 40px Caveat'; C.textAlign = 'center'; C.fillStyle = '#fff'; C.fillText(msg, 250, ly - 160); C.globalAlpha = 1; }
      if (tt > END && !fin) { fin = true; AU.sfx('item'); M.top.textContent = 'Приехали на мойку! ✨'; removeEventListener('keydown', kb); setTimeout(() => { M.close(); res({ hearts, splash }); }, 1300); }
      if (!fin || tt < END + 2) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  });
}

// --- мойка самообслуживания: химия → пена → керхер → вытираем → пылесос ---
function washGame(extraDirt = 0) {
  return new Promise(res => {
    const M = fullCanvas('');
    const { c, cvs } = M; const S = cvs.width / 960;
    const car = IMG['spr/car_side.png'], bg = IMG['bg/carwash.jpg'];
    const CW = 720, CH = car ? CW * car.height / car.width : 320, CX = 480 - CW / 2, CY = 488 - CH;
    const mk = () => { const k = document.createElement('canvas'); k.width = 480; k.height = 270; return k; };
    const mask = mk(), mc = mask.getContext('2d'); if (car) mc.drawImage(car, CX / 2, CY / 2, CW / 2, CH / 2);
    const md = mc.getImageData(0, 0, 480, 270).data; const idx = []; for (let i = 0; i < 480 * 270; i += 3) if (md[i * 4 + 3] > 120) idx.push(i);
    const dirt = mk(), dc = dirt.getContext('2d'), coat = mk(), cc = coat.getContext('2d'), wet = mk(), wc = wet.getContext('2d');
    const R = rng(77); dc.fillStyle = '#7a6248'; for (let i = 0; i < 70 + extraDirt * 8; i++) { dc.globalAlpha = .25 + R() * .35; ell(dc, CX / 2 + R() * CW / 2, CY / 2 + CH / 4 + R() * CH / 4, 6 + R() * 18, 3 + R() * 8, R() * 3); dc.fill(); }
    dc.globalAlpha = 1;
    const clip = k => { const x = k.getContext('2d'); x.globalCompositeOperation = 'destination-in'; x.drawImage(mask, 0, 0); x.globalCompositeOperation = 'source-over'; };
    clip(dirt);
    const cover = k => { const d = k.getContext('2d').getImageData(0, 0, 480, 270).data; let n = 0; for (const i of idx) if (d[i * 4 + 3] > 50) n++; return n / idx.length; };
    const STEPS = [
      { t: '1. Наносим розовую химию — води по машине 🩷', tool: '🧴', paint: 'pink', goal: .7 },
      { t: '2. Теперь белая пена — покрываем всю машину ☁️', tool: '🫧', paint: 'foam', goal: .7 },
      { t: '3. Смываем всё керхером 💦', tool: '🔫', rinse: true, goal: .8 },
      { t: '4. Вытираем насухо тряпками 🧽', tool: '🧽', dry: true, goal: .8 },
    ];
    let step = 0, down = false, px = -99, py = -99, parts = [], prog = 0, tc = 0, done = false, wet0 = 1;
    const setTop = () => { M.top.textContent = STEPS[step].t; }; setTop();
    const brush = (x, y) => {
      const st = STEPS[step]; if (!st) return; const hx = x / 2, hy = y / 2;
      if (st.paint === 'pink') { cc.fillStyle = 'rgba(244,140,180,.18)'; for (let k = 0; k < 2; k++) { ell(cc, hx + (Math.random() - .5) * 20, hy + (Math.random() - .5) * 20, 4 + Math.random() * 4, 4 + Math.random() * 4); cc.fill(); } for (let k = 0; k < 3; k++) parts.push({ x: x - 40, y: y - 60, vx: 3 + Math.random() * 2, vy: 2 + Math.random() * 2, a: 1, col: '#f48cb4', r: 3 }); }
      else if (st.paint === 'foam') { for (let k = 0; k < 2; k++) { if (Math.random() < .4) continue; const r = 4 + Math.random() * 6; ell(cc, hx + (Math.random() - .5) * 20, hy + (Math.random() - .5) * 26, r, r); cc.fillStyle = 'rgba(255,255,255,.92)'; cc.fill(); cc.strokeStyle = 'rgba(200,215,230,.8)'; cc.lineWidth = 1; cc.stroke(); } }
      else if (st.rinse) { [cc, dc].forEach(k => { k.globalCompositeOperation = 'destination-out'; ell(k, hx, hy, 15, 15); k.fill(); k.globalCompositeOperation = 'source-over'; }); wc.fillStyle = 'rgba(190,225,255,.75)'; for (let k = 0; k < 4; k++) { ell(wc, hx + (Math.random() - .5) * 34, hy + (Math.random() - .5) * 34, 1.5 + Math.random() * 2.5, 2 + Math.random() * 3); wc.fill(); } for (let k = 0; k < 4; k++) parts.push({ x: x - 50, y: y - 70, vx: 4 + Math.random() * 2, vy: 3 + Math.random() * 3, a: 1, col: '#bfe3ff', r: 2.5 }); }
      if (st.paint) clip(coat);
      if (st.dry) { wc.globalCompositeOperation = 'destination-out'; ell(wc, hx, hy, 15, 12); wc.fill(); wc.globalCompositeOperation = 'source-over'; }
    };
    const mv = e => { const [x, y] = toLocal(e); px = x; py = y; if (down || e.pointerType === 'mouse') { brush(x, y); if (tc % 4 === 0) AU.sfx && 0; } };
    cvs.addEventListener('pointerdown', e => { down = true; mv(e); }); cvs.addEventListener('pointermove', mv); addEventListener('pointerup', () => down = false);
    const clr = k => k.getContext('2d').clearRect(0, 0, 480, 270);
    const next = () => {
      if (step === 2) { clr(coat); clr(dirt); }
      if (step === 3) clr(wet);
      step++; AU.sfx('ok');
      if (step === 3) { clip(wet); wet0 = Math.max(.05, cover(wet)); }
      if (step < STEPS.length) { setTop(); return; }
      done = true; AU.sfx('item');
      M.top.innerHTML = 'Блестит! Как новая ✨ <button class="btn main" style="margin-left:.6em">🧹 Пропылесосить салон</button> <button class="btn">Готово ♡</button>';
      const [b1, b2] = M.top.querySelectorAll('button');
      b1.onclick = () => { b1.disabled = true; M.top.firstChild.textContent = 'Вжжжж… Салон тоже чистый ✨ '; AU.sfx('pop'); vac = 1.6; };
      b2.onclick = () => { M.close(); res(); };
    };
    let vac = 0;
    const loop = () => {
      tc++; c.setTransform(S, 0, 0, S, 0, 0);
      if (bg) { const w = 540 * bg.width / bg.height; c.drawImage(bg, 480 - w / 2, 0, w, 540); }
      if (car) { c.save(); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 18; c.shadowOffsetY = 6; c.drawImage(car, CX, CY, CW, CH); c.restore(); }
      c.drawImage(dirt, 0, 0, 960, 540); c.drawImage(coat, 0, 0, 960, 540); c.drawImage(wet, 0, 0, 960, 540);
      parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.a -= .04; c.globalAlpha = Math.max(0, p.a); c.fillStyle = p.col; ell(c, p.x, p.y, p.r, p.r); c.fill(); }); c.globalAlpha = 1; parts = parts.filter(p => p.a > 0);
      if (vac > 0) { vac -= 0.016; for (let k = 0; k < 4; k++) sparkle(c, 380 + k * 60, 300 + Math.sin(k + vac * 9) * 20, G.t + k, '#fff', 1.2); }
      if (!done && px > 0) { c.font = '44px serif'; c.textAlign = 'center'; c.fillText(STEPS[step].tool, px + 26, py - 14); }
      if (!done && tc % 15 === 0) { const st = STEPS[step]; prog = st.paint ? cover(coat) / st.goal : st.rinse ? (1 - cover(coat)) / st.goal : (1 - cover(wet) / wet0) / st.goal; if (prog >= 1) { if (st.paint === 'pink') { /* оставляем розовый слой под пеной */ } next(); prog = 0; } }
      rr(c, 330, 70, 300, 14, 7); fs(c, '#fff', INK, 2); rr(c, 330, 70, 300 * Math.min(1, done ? 1 : prog), 14, 7); fs(c, '#f4a7b4', null);
      if (done) for (let k = 0; k < 6; k++) sparkle(c, 220 + k * 100, 260 + Math.sin(k * 2 + G.t * 3) * 50, G.t + k, '#fff', 1.4);
      if (OV.contains(cvs)) requestAnimationFrame(loop);
    };
    loop();
  });
}


// --- уход за Вилли ---
function tempGame() {
  return new Promise(res => {
    const d = openPanel(`<h2>Температура воды 🌡️</h2><p>Вилли нравится тёплая вода. Подбери комфортную температуру.</p><div class="row" style="margin:.8em 0"><button class="btn" data-d="-1">−</button><input type="range" min="16" max="34" value="19" step="1" style="flex:1;accent-color:#5f7fb6"><button class="btn" data-d="1">+</button><b class="v" style="font-size:1.6em;width:3.4em;text-align:right">19 °C</b></div><div class="say"></div><div class="row" style="justify-content:flex-end"><button class="btn main" disabled>Готово</button></div>`, 'paper panel mg');
    const r = d.querySelector('input'), v = d.querySelector('.v'), s = d.querySelector('.say'), b = d.querySelector('button');
    const upd = () => { const x = +r.value; v.textContent = x + ' °C'; const ok = x >= 24 && x <= 26; b.disabled = !ok; s.textContent = x < 22 ? 'Вилли: «Брр… я же не пингвин»' : x < 24 ? 'Вилли: «Уже теплее, но можно ещё чуть-чуть»' : ok ? 'Вилли: «Идеально! 24–26 °C — как я люблю ♡»' : x <= 28 ? 'Вилли: «Тепловато… давай чуть пониже»' : 'Вилли: «Я черепаха, а не суп!»'; };
    d.querySelectorAll('[data-d]').forEach(x => x.onclick = () => { r.value = +r.value + +x.dataset.d; AU.sfx('pop'); upd(); }); r.oninput = upd; r.addEventListener('pointerdown', e => e.stopPropagation()); upd();
    b.onclick = () => { AU.sfx('ok'); closePanel(); res(); };
  });
}
function lampGame() {
  return new Promise(res => {
    const st = { heat: false, uv: false };
    const d = openPanel(`<h2>Лампы для Вилли 💡</h2><p>Черепахам нужно греться и получать ультрафиолет — так панцирь будет крепким.</p><div class="row" style="margin:.8em 0;gap:1em"><button class="btn" data-k="heat">🔆 Лампа для обогрева: выкл</button><button class="btn" data-k="uv">🟣 UV-лампа: выкл</button></div><div class="say"></div>`, 'paper panel mg');
    d.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k; st[k] = !st[k]; AU.sfx('pop'); b.textContent = (k === 'heat' ? '🔆 Лампа для обогрева: ' : '🟣 UV-лампа: ') + (st[k] ? 'вкл' : 'выкл'); b.classList.toggle('main', st[k]); if (st.heat && st.uv) { d.querySelector('.say').textContent = 'Вилли: «О-о-о, солнышко! Пойду погреюсь на бережке»'; AU.sfx('ok'); setTimeout(() => { closePanel(); res(); }, 1400); } });
  });
}
function waterGame() {
  return new Promise(res => {
    let p = 0;
    const d = openPanel(`<h2>Чистая вода 💧</h2><p>Нажимай, чтобы долить чистой отстоянной воды и проверить фильтр.</p><div class="bar" style="height:1.4em;margin:.8em 0"><i></i></div><div class="say"></div><div class="row" style="justify-content:center"><button class="btn main">💧 Долить воды</button></div>`, 'paper panel mg');
    const bar = d.querySelector('.bar i'), b = d.querySelector('button'), s = d.querySelector('.say');
    b.onclick = () => { p = Math.min(100, p + 20); bar.style.width = p + '%'; AU.sfx('pop'); s.textContent = p < 100 ? ['Буль…', 'Буль-буль…', 'Фильтр работает ✓', 'Почти!'][p / 20 - 1] : 'Вилли: «Свежо! Спасибо»'; if (p >= 100) { b.disabled = true; AU.sfx('ok'); setTimeout(() => { closePanel(); res(); }, 1200); } };
  });
}
function feedGame() {
  return new Promise(res => {
    const items = [['🥣', 'Корм для черепах', 1, 'Вилли: «Мой любимый! Ням.»'], ['🦐', 'Креветка', 1, 'Вилли: «Деликатес! Иногда можно ♡»'], ['🥬', 'Листик салата', 1, 'Вилли: «Хрум. Полезно!»'], ['🍞', 'Хлеб', 0, 'Вилли: «Хлеб черепахам нельзя!»'], ['🍟', 'Чипсы', 0, 'Вилли: «Это для людей. И то не очень.»'], ['🌭', 'Сосиска', 0, 'Вилли: «Нет-нет, мне такое вредно»']].sort(() => Math.random() - .5);
    let got = 0;
    const d = openPanel(`<h2>Покормить Вилли 🐢</h2><p>Выбери полезную еду. Немного — черепахи не любят переедать.</p><div class="tiles"></div><div class="say"></div>`, 'paper panel mg');
    const tl = d.querySelector('.tiles'), s = d.querySelector('.say');
    items.forEach(([e, n, ok, r]) => { const b = document.createElement('button'); b.className = 'tile'; b.innerHTML = `<span class="e">${e}</span>${n}`; b.onclick = () => { s.textContent = r; if (ok) { AU.sfx('pop'); b.classList.add('ok'); got++; if (got === 2) { AU.sfx('ok'); setTimeout(() => { s.textContent = 'Вилли: «Я сыт и счастлив. Спасибо!»'; }, 900); setTimeout(() => { closePanel(); res(); }, 2200); } } else { AU.sfx('no'); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); } }; tl.appendChild(b); });
  });
}

// --- письмо в финале ---
const LETTER = [
  "Когда-то наша история началась с одного случайного сообщения в интернете. Тогда мы даже не подозревали, насколько сильно изменится наша жизнь!\n\nЗатем были первая встреча, долгие прогулки, уютные кафе, переезд в другой город, первый день нашей совместной жизни, путешествия и тысячи маленьких моментов, которые стали частью нашей большой истории.",
  "За это время мы успели прожить столько всего вместе! Не всегда всё получалось с первого раза, иногда приходилось менять планы и начинать заново. Но самое ценное для меня то, что мы проходили через всё это вместе.\n\nСпасибо тебе за заботу, поддержку и терпение. За крепкие объятия, сюрпризы, совместные прогулки, уютные вечера и за то, что ты выслушиваешь мои бесконечные истории!\n\nСпасибо за то, что даже самые обычные дни рядом с тобой становятся особенными!\n\nИ отдельное спасибо за то, что однажды на мой вопрос «Поедешь со мной?» ты ответил: «С кайфом, поехали!»",
  "Сегодня тебе исполняется 22 года. Я от всей души желаю тебе быть самым счастливым, здоровым, верить в себя, осуществлять даже самые смелые мечты и никогда не переставать радоваться жизни!\n\nЯ желаю и хочу, чтобы у тебя всё получилось, чтобы ты гордился собой и своими достижениями. А мне хочется всегда быть рядом, поддерживать тебя, радоваться твоим победам и разделять с тобой самые важные моменты жизни.",
  "Если бы мне предложили прожить нашу историю ещё раз, я бы снова выбрала тебя!\n\nЯ безумно сильно люблю тебя и с нетерпением жду того, что нам ещё предстоит пережить вместе!\n\nИ пусть игра о нашей истории любви уже заканчивается, но наша история продолжается дальше!\n\nС твоим днем, мой любимый Полатикус! ❤️\n~ с любовью, твоя Кира."
];
function envelopeView() {
  return new Promise(res => {
    const d = openPanel(`<div class="env"><img src="spr/envelope.png" alt=""><div class="hand" style="font-size:1.5em;margin-top:.2em">Для тебя ♡</div><button class="btn main">Открыть письмо</button></div>`, 'envwrap');
    const go = () => { AU.sfx('tap'); closePanel(); res(); };
    d.querySelector('button').onclick = go; d.querySelector('img').onclick = go;
  });
}
async function letterView() {
  await envelopeView();
  return new Promise(res => {
    let pg = 0, timer = null;
    const d = openPanel(`<img class="seal" src="spr/seal.png" alt=""><div class="txt"></div><div class="row" style="justify-content:space-between;margin-top:.4em"><span class="hand pgn" style="font-size:1.2em;opacity:.6"></span><button class="btn main">Дальше ♡</button></div>`, 'letter');
    const tx = d.querySelector('.txt'), b = d.querySelector('button'), pn = d.querySelector('.pgn');
    const show = () => {
      clearInterval(timer); const full = LETTER[pg]; let i = 0; pn.textContent = (pg + 1) + ' / ' + LETTER.length;
      b.textContent = pg === LETTER.length - 1 ? 'Обнять ♡' : 'Дальше ♡';
      timer = setInterval(() => { i += 1; if (full[i - 1] === '<') i = full.indexOf('>', i) + 1; tx.innerHTML = full.slice(0, i).replace(/<b>([^<]*)$/, '<b>$1</b>'); if (i >= full.length) { clearInterval(timer); tx.innerHTML = full; } }, SETTINGS.fast ? 10 : 32);
    };
    b.onclick = () => { AU.sfx('tap'); if (tx.innerHTML.length < LETTER[pg].length - 4) { clearInterval(timer); tx.innerHTML = LETTER[pg]; return; } pg++; if (pg < LETTER.length) show(); else { clearInterval(timer); closePanel(); res(); } };
    show();
  });
}


// ---------- центр города: прохожие, музыканты, дождь ----------
const CROWD = Array.from({ length: 9 }, (_, i) => ({ x: (i * 211) % 960, sp: (i % 2 ? 1 : -1) * (10 + (i * 7) % 14), col: ['#6f6a7c', '#7c6a66', '#5f6f7c', '#806a80', '#6c7a68'][i % 5], h: 52 + (i * 7) % 16, y: 372 + (i % 3) * 8, um: ['#e8737f', '#8fb3df', '#f6d36b', '#4a4458'][i % 4] }));
function spr(c, name, x, y, h, flip) { const im = IMG['spr/' + name + '.png']; if (!im) return; const w = im.width * h / im.height; c.save(); c.translate(x, y); if (flip) c.scale(-1, 1); c.drawImage(im, -w / 2, -h, w, h); c.restore(); }
function centerFx(c, t) {
  // уличные музыканты
  const b1 = Math.sin(t * 4) * 1.5, b2 = Math.sin(t * 4 + 1.5) * 1.5;
  spr(c, 'p_stand', 205, 425, 120);
  spr(c, 'vio_play', 170, 432 + b1, 235);
  spr(c, 'p_amp', 395, 438, 58);
  spr(c, 'gui_play', 330, 436 + b2, 245);
  spr(c, 'p_case', 260, 452, 46);
  c.save(); c.fillStyle = '#4b3b3f'; c.font = '26px serif';
  for (let i = 0; i < 4; i++) { const k = (t * 0.45 + i / 4) % 1; c.globalAlpha = (1 - k) * 0.9; c.fillText(i % 2 ? '♪' : '♫', 230 + Math.sin(t * 2 + i) * 70, 200 - k * 110); }
  c.restore();
}
function rainFx(c, t) {
  if (!F.rain) return;
  F.rain = Math.min(1, F.rain + 0.004);
  c.save(); c.setTransform(K, 0, 0, K, 0, 0);
  c.fillStyle = `rgba(70,80,110,${0.16 * F.rain})`; c.fillRect(0, 0, 960, 540);
  c.strokeStyle = 'rgba(220,230,250,.55)'; c.lineWidth = 1.3; c.beginPath();
  const n = Math.floor(70 * F.rain);
  for (let i = 0; i < n; i++) { const x = (i * 97.3 + t * 60) % 1000 - 20, y = (i * 53.7 + t * 620) % 600 - 40; c.moveTo(x, y); c.lineTo(x - 4, y + 16); }
  c.stroke(); c.restore();
}

function drawEmptyBench(c) {
  // пустая лавочка: берём нижнюю часть спрайта со скамейкой без людей — рисуем доски поверх
  const x = 480, y = GY + 20, w = 330, h = 125;
  c.save(); c.translate(x - w / 2, y - h);
  c.fillStyle = 'rgba(40,30,30,.2)'; ell(c, w / 2, h, w / 2, 8); c.fill();
  for (let i = 0; i < 3; i++) { c.fillStyle = i % 2 ? '#6e4a34' : '#7d5640'; rr(c, 0, i * 20, w, 15, 3); c.fill(); }
  c.fillStyle = '#7d5640'; rr(c, 0, 78, w, 14, 3); c.fill();
  c.fillStyle = '#2b2a2c'; c.fillRect(22, 0, 9, h); c.fillRect(w - 31, 0, 9, h);
  c.restore();
}
function blackCard(text) {
  return new Promise(res => {
    const d = openPanel(`<div style="position:absolute;inset:0;background:#000;display:grid;place-items:center;cursor:pointer"><div style="color:#fff;font-family:Caveat;font-size:2.3em;text-align:center;max-width:80%;line-height:1.2;animation:pop 1.6s ease-out">${text}</div><div style="position:absolute;right:1.2em;bottom:.8em;color:#fff;opacity:.6;font-size:.75em">нажми, чтобы продолжить</div></div>`, 'fullmg');
    OV.style.background = '#000';
    setTimeout(() => d.addEventListener('pointerdown', () => { AU.sfx('tap'); closePanel(); res(); }), 900);
  });
}

// ==================== ГЛАВЫ ====================
const CHAPTERS = [
// ---------------- ПРОЛОГ ----------------
{ num: 'Пролог', title: 'Первое сообщение', date: '19 июня 2025', async run(run) {
  F = {};
  setScene('room', { px: 820, pdir: -1, he: 'he_home', hot: [
    Hot({ x: 340, y: 240, w: 380, h: 110, ix: 330, label: 'Подушки', use: async () => { await narr('Можно было бы лечь спать пораньше. Но вечер ещё не закончился…'); } }),
    Hot({ x: 0, y: 120, w: 80, h: 300, ix: 120, label: 'Шкаф-купе', use: async () => { await say('he', 'В зеркале — человек, которому сейчас кто-то напишет. Наверное.', 'think'); } }),
    Hot({ x: 560, y: 370, w: 110, h: 60, ix: 700, label: 'Телефон', task: true, when: () => !isDone('chat'),
      draw: (c, t) => { const vib = Math.sin(t * 40) * (Math.sin(t * 2) > 0.3 ? 1.5 : 0); c.save(); c.translate(612 + vib, 402); c.rotate(-0.25); rr(c, -26, -13, 52, 26, 6); fs(c, '#141418', '#000', 2); c.fillStyle = '#9fd0ff'; rr(c, -21, -9, 42, 18, 3); c.fill(); c.fillStyle = '#fff'; c.font = '700 7px Nunito'; c.textAlign = 'center'; c.fillText('Дайвинчик', 0, 2); c.restore(); const g = c.createRadialGradient(612, 402, 2, 612, 402, 70); g.addColorStop(0, 'rgba(160,210,255,.45)'); g.addColorStop(1, 'rgba(160,210,255,0)'); c.fillStyle = g; c.fillRect(540, 330, 150, 140); },
      use: async () => { done('phone'); await say('he', 'Дайвинчик: взаимная симпатия. Кира…', 'surprised'); await say('he', 'Начну со стикера. Классика.', 'happy'); await chatGame(CHAT); done('chat'); } }),
  ], fx: (c, t) => { const g = c.createLinearGradient(0, 0, 960, 0); g.addColorStop(0, 'rgba(255,170,120,.18)'); g.addColorStop(1, 'rgba(120,110,190,.12)'); c.fillStyle = g; c.fillRect(0, 0, 960, 540); rr(c, 430, 14, 100, 30, 15); fs(c, 'rgba(30,30,50,.55)', null); c.font = '800 17px Nunito'; c.fillStyle = '#ffd98a'; c.textAlign = 'center'; c.fillText(t % 2 < 1.2 ? '20:19' : '20 19', 480, 35); } });
  await fade(false); alive(run);
  await chapterCard('19 июня 2025 · 20:19', 'Пролог. Первое сообщение', 'Иногда самые важные люди появляются в нашей жизни совершенно случайно…');
  setTasks('Первое сообщение', '19 июня 2025', [['phone', 'Найти телефон'], ['chat', 'Написать Кире']]);
  await talk(async () => { await narr('Вечер. Комната. На кровати вибрирует телефон...'); });
  hint('Нажимай на предметы, чтобы подойти и осмотреть их. На компьютере — стрелки и пробел.', 5500);
  await allTasks(); alive(run);
  await talk(async () => { await say('he', 'Химия — 95. Серьёзная и вежливая девушка.', 'blush'); await narr('В ту ночь Кира ждала результаты ЕГЭ по биологии. А Полат, кажется, ждал её следующее сообщение ♡'); });
  await giveItem('msg');
} },

// ---------------- ГЛАВА 1 ----------------
{ num: 'Глава 1', title: 'Первая встреча', date: '21 июня 2025', async run(run) {
  F = { wheel: false, fount: false };
  const visit = async (k, fn) => { await fn(); F[k] = true; if (F.wheel && F.fount) done('walk'); };
  // --- сцена 1: парк Революции — знакомство
  setScene('park2', { px: 900, pdir: -1, he: 'he_meet', she: 'she_meet2', sx: 330, sdir: 1, follow: false, minX: 40, maxX: 920, hot: [
    Hot({ x: 280, y: 110, w: 100, h: 360, ix: 450, label: 'Это Кира!', task: true, when: () => !isDone('meet'), use: async () => {
      face(she, he.x); face(he, she.x);
      await say('she', 'Привет! 🙂', 'happy');
      await say('he', 'Привет!', 'happy');
      await narr('Полат протягивает руку.');
      toast('🤝');
      await say('he', 'Я Полат.', 'normal');
      await say('she', 'Приятно познакомиться, Кира.', 'blush');
      await say('he', 'Пойдём прогуляемся по центру?', 'happy');
      await say('she', 'Пойдём!', 'happy');
      she.follow = true; done('meet'); } }),
    Hot({ x: 0, y: 240, w: 70, h: 230, ix: 60, label: '← Гулять по центру', task: true, when: () => isDone('meet') && !F.toCenter, use: async () => { F.toCenter = true; } }),
  ] });
  await fade(false); alive(run);
  await chapterCard('21 июня 2025', 'Глава 1. Первая встреча', 'Парк Революции, лето и лёгкое волнение');
  setTasks('Первая встреча', '21 июня 2025', [['meet', 'Познакомиться с Кирой'], ['walk', 'Погулять по центру'], ['cafe', 'Купить Кире кофе в «Кексе»'], ['river', 'Посидеть на набережной'], ['taxi', 'Проводить Киру домой']]);
  await talk(async () => { await say('he', 'Парк Революции. Вон, кажется, она…', 'think'); });
  while (!F.toCenter) { await sleep(120); alive(run); }
  // --- сцена 2: прогулка по центру, музыканты, дождь
  lock(); await fade(true);
  F.rain = 0;
  setScene('center', { px: 880, pdir: -1, he: 'he_meet', she: 'she_meet2', sx: 950, minX: 40, maxX: 920, hot: [
    Hot({ x: 130, y: 200, w: 300, h: 230, ix: 500, label: 'Уличные музыканты', task: true, when: () => !isDone('walk'), use: async () => {
      face(he, 280); face(she, 280); AU.tune && AU.tune();
      await narr('Уличные музыканты играют что-то очень летнее. Вокруг — люди, смех, вечерний центр.');
      await say('she', 'Обожаю, когда в городе так живо.', 'happy');
      await say('he', 'Тогда нам повезло с вечером.', 'happy');
      F.rain = 1; await sleep(900);
      await say('she', 'Блин, дождь пошёл!', 'surprised');
      await say('he', 'Давай зайдём в кафе?', 'normal');
      await say('she', 'Давай, тут рядом есть «Кекс».', 'happy');
      done('walk'); } }),
    Hot({ x: 0, y: 240, w: 70, h: 230, ix: 60, label: '← В «Кекс»', task: true, when: () => isDone('walk') && !F.toCafe, use: async () => { F.toCafe = true; } }),
  ], fx: centerFx, front: rainFx });
  await fade(false); free();
  while (!F.toCafe) { await sleep(120); alive(run); }
  // --- сцена 2: «Кекс» снаружи
  lock(); await fade(true);
  setScene('keksOut', { px: 880, pdir: -1, he: 'he_meet', she: 'she_meet2', sx: 940, minX: 40, maxX: 920, front: rainFx, hot: [
    Hot({ x: 470, y: 290, w: 140, h: 180, ix: 540, label: 'Зайти в «Кекс»', task: true, when: () => !F.inside, use: async () => { F.inside = true; } }),
  ] });
  await fade(false); free();
  while (!F.inside) { await sleep(120); alive(run); }
  // --- сцена 3: «Кекс» внутри
  lock(); await fade(true);
  setScene('keksIn', { px: 420, pdir: 1, he: 'he_meet', she: 'she_meet2', sx: 300, minX: 60, maxX: 900, hot: [
    Hot({ x: 30, y: 150, w: 210, h: 280, ix: 260, label: 'Витрина', use: async () => { await say('she', 'Эти пирожные выглядят как маленькие произведения искусства.', 'love');  await say('he', 'Согласен, выглядят очень красиво.', 'happy');} }),
    Hot({ x: 560, y: 180, w: 220, h: 160, ix: 640, label: 'Купить Кире кофе', task: true, when: () => !isDone('cafe'), use: async () => {
      const list = await coffeeGame();
      const lw = list.map((x, i) => i ? x.toLowerCase() : x); const txt = lw.length > 1 ? lw.slice(0, -1).join(', ') + ' и ' + lw[lw.length - 1] : lw[0];
      await say('she', `${txt} — спасибо! ♡`, 'love');
      await narr('Вы садитесь за столик и разговариваете.'); done('cafe'); } }),
    Hot({ x: 900, y: 240, w: 60, h: 230, ix: 890, label: 'На набережную →', task: true, when: () => isDone('cafe') && !F.toRiver, use: async () => { F.toRiver = true; } }),
  ] });
  await fade(false); free();
  while (!F.toRiver) { await sleep(120); alive(run); }
  // --- сцена 3: набережная
  lock(); await fade(true);
  setScene('river', { px: 860, pdir: -1, he: 'he_meet', she: 'she_meet2', sx: 930, minX: 40, maxX: 920, hot: [
    Hot({ x: 380, y: 300, w: 200, h: 170, ix: 520, label: 'Лавочка у реки', task: true, when: () => !isDone('river'), use: async () => {
      face(he, 300); face(she, 300);
      await narr('Вы садитесь на лавочку у Дона и разговариваете.');
      await narr('Иногда повисает пауза — и оба делают вид, что очень внимательно смотрят на реку.');
      done('river'); } }),
    Hot({ x: 0, y: 240, w: 70, h: 230, ix: 60, label: '← В парк Революции', task: true, when: () => isDone('river') && !F.toPark, use: async () => { F.toPark = true; } }),
  ] });
  await fade(false); free();
  while (!F.toPark) { await sleep(120); alive(run); }
  // --- сцена 4: парк Революции вечером
  lock(); await fade(true);
  setScene('parkNight', { px: 860, pdir: -1, he: 'he_meet', she: 'she_meet2', sx: 930, minX: 40, maxX: 920, hot: [
    Hot({ x: 560, y: 330, w: 220, h: 130, ix: 700, label: 'Вызвать такси', task: true, when: () => !isDone('taxi'), use: async () => {
      face(he, she.x); face(she, he.x);
      await say('he', 'Давай вызову такси? Сначала тебя довезём.', 'normal');
      await say('she', 'Давай. Спасибо 🙂', 'blush');
      done('taxi'); } }),
  ] });
  await fade(false); free();
  await allTasks(); alive(run);
  await blackCard('На этом моменте завершилась наша первая, но далеко не последняя встреча');
  await allTasks(); alive(run);
  await giveItem('ticket');
} },

// ---------------- ГЛАВА 2 ----------------
{ num: 'Глава 2', title: 'Наше первое лето вдвоём', date: 'июнь – июль 2025', async run(run) {
  F = {};
  const SPR1 = { he: 'polat22', she: 'kira22' };
  // --- сцена 1: летний парк
  setScene('summerPark', { px: 460, he: 'he_summer', she: 'she_summer', sx: 380, spr: SPR1, minX: 40, maxX: 920, hot: [
    Hot({ x: 140, y: 330, w: 140, h: 120, ix: 300, label: 'Лавочка', task: true, when: () => !isDone('bench'), use: async () => {
      face(he, 210); face(she, 210);
      await narr('Вы садитесь на лавочку в тени деревьев и говорите обо всём на свете.');
      const k = await choose(['Про фильмы и сериалы 🎬', 'Про мечты и планы ✨', 'Про самые смешные истории 😂']);
      await narr(['Выясняется, что Кира может пересматривать любимые фильмы бесконечно, а Полату хватает одного раза — второй раз он уже не выдерживает 😄', 'Кира рассказывает про медицину, Полат — про свои планы. Слушать друг друга оказывается очень легко.', 'Вы смеётесь так, что прохожие оглядываются.'][k]);
      await say('she', 'С тобой так легко разговаривать.', 'blush');
      await say('he', 'Взаимно. Кажется, темы не заканчиваются.', 'happy');
      done('bench'); } }),
    Hot({ x: 560, y: 330, w: 160, h: 130, ix: 600, label: 'Бадминтон', task: true, when: () => !isDone('badm'), use: async () => {
      await say('she', 'Сыграем в бадминтон? Чур, я подаю!', 'happy');
      const r = await badmintonGame();
      await say('she', r >= 10 ? `${r} ударов без падения! Мы команда 🏸` : `${r} ударов — неплохо! В следующий раз побьём рекорд 😄`, 'happy');
      done('badm'); } }),
    Hot({ x: 900, y: 260, w: 60, h: 210, ix: 900, label: 'В парк альпак →', task: true, when: () => isDone('bench') && isDone('badm') && !F.go1, use: async () => { F.go1 = true; } }),
  ] });
  await fade(false); alive(run);
  await chapterCard('Июнь – июль 2025', 'Глава 2. Наше первое лето вдвоём', 'Парк, альпаки и море — лето, которого было мало');
  setTasks('Наше первое лето вдвоём', 'июнь – июль 2025', [['bench', 'Поболтать на лавочке'], ['badm', 'Сыграть в бадминтон'], ['alp', 'Покормить альпак'], ['photo', 'Сфотографироваться с альпаками'], ['train', 'Поехать в Мержаново'], ['sunset', 'Встретить закат у моря']]);
  await talk(async () => { await narr('Лето. Вы видитесь всё чаще — и любимым местом становится парк.'); });
  while (!F.go1) { await sleep(120); alive(run); }
  // --- сцена 2: парк альпак
  lock(); await fade(true);
  setScene('alpaca', { px: 820, pdir: -1, he: 'he_summer', she: 'she_summer', sx: 900, spr: { he: 'polat3', she: 'kira3' }, heDy: 16, minX: 60, maxX: 900, fx: stageFx, hot: [
    Hot({ x: 380, y: 330, w: 200, h: 150, ix: 600, label: 'Покормить альпак', task: true, when: () => !isDone('alp'), use: async () => {
      await say('she', 'Смотри, какая пушистая! Давай покормим?', 'happy');
      await fade(true); setStage('feed'); await fade(false);
      const n = await feedStage();
      await say('she', 'Она ест прямо с руки! Какая милая 🦙', 'happy');
      await say('he', 'Кажется, теперь мы её лучшие друзья.', 'happy');
      await fade(true); setStage(null); await fade(false);
      done('alp'); } }),
    Hot({ x: 700, y: 330, w: 160, h: 150, ix: 600, label: 'Сфотографироваться', task: true, when: () => isDone('alp') && !isDone('photo'), use: async () => {
      await say('she', 'Сфоткай меня с альпакой!', 'happy');
      await fade(true); setStage('photo'); await fade(false);
      await say('he', 'Так, улыбаемся… Три, два, один!', 'happy');
      F.flash = 1; AU.sfx('ok'); await sleep(500);
      snapPhoto.src = scenePhoto(null, null, 0, 'photo2_kira') || photoCanvas(); await snapPhoto('Кира и альпака ♡');
      await narr('Альпака позирует лучше всех. Вы смеётесь до слёз — весело так, что не хочется уходить.');
      await fade(true); setStage(null); await fade(false);
      done('photo'); } }),
    Hot({ x: 0, y: 260, w: 60, h: 210, ix: 70, label: '← На вокзал', task: true, when: () => isDone('photo') && !F.go2, use: async () => { F.go2 = true; } }),
  ] });
  F.stage = null;
  await fade(false); free();
  while (!F.go2) { await sleep(120); alive(run); }
  // --- электричка
  lock(); await fade(true); await fade(false);
  await trainRide();
  done('train');
  // --- сцена 3: Мержаново
  setScene('lighthouse', { px: 760, pdir: -1, he: 'he_summer', she: 'she_summer', sx: 840, spr: { he: 'polat4', she: 'kira4' }, minX: 60, maxX: 900, hot: [
    Hot({ x: 300, y: 340, w: 220, h: 120, ix: 420, label: 'Прогуляться к маяку', use: async () => { face(he, 300); face(she, 300); await say('she', 'Смотри, маяк! Как с открытки.', 'happy'); await say('he', 'И море — Азовское, тёплое.', 'happy'); } }),
    Hot({ x: 820, y: 320, w: 140, h: 140, ix: 760, label: 'Лавочка у моря', task: true, when: () => !isDone('sunset'), use: async () => {
      face(he, 300); face(she, 300);
      F.dusk = 1;
      await narr('Вы садитесь на лавочку и смотрите, как солнце медленно опускается в Азовское море.');
      await narr('Тихо. Только волны, ветер и вы вдвоём.');
      await say('she', 'Хочу, чтобы это лето не заканчивалось.', 'love');
      await say('he', 'Тогда будем делать так, чтобы каждое было таким же.', 'happy');
      done('sunset'); } }),
  ], fx: (c, t) => { if (F.dusk) { F.dusk = Math.min(1.6, F.dusk + 0.002); c.save(); c.setTransform(K, 0, 0, K, 0, 0); c.fillStyle = `rgba(120,60,90,${(F.dusk - 1) * 0.35})`; c.fillRect(0, 0, 960, 540); c.restore(); } for (let i = 0; i < 5; i++) sparkle(c, 140 + i * 50, 290 + Math.sin(t + i) * 4, t + i, 'rgba(255,230,180,.8)', .5); } });
  await fade(false); free();
  await talk(async () => { await narr('Мержаново. Тёплый вечер, запах моря и маяк на холме.'); });
  await allTasks(); alive(run);
  await giveItem('polaroid');
} },

// ---------------- ГЛАВА 3 ----------------
{ num: 'Глава 3', title: 'Поедешь со мной?', date: 'начало августа 2025', async run(run) {
  F = {};
  const benchFx = (c, t) => spr(c, F.bench || 'bench2_a', 480, GY + 20, 230);
  setScene('park3', { px: 120, he: 'he_city', she: 'she_summer', sx: 50, spr: { he: 'polat5', she: 'kira5' }, fx: (c, t) => { if (!F.sit) drawEmptyBench(c); else benchFx(c, t); }, minX: 40, maxX: 920, hot: [
    Hot({ x: 360, y: 300, w: 240, h: 170, ix: 300, label: 'Сесть на лавочку', task: true, when: () => !isDone('talk'), use: async () => {
      await fade(true); F.sit = true; F.bench = 'bench2_a'; G.player.hidden = true; G.comp.on = false; await fade(false);
      await narr('Вы садитесь на лавочку и, как обычно, начинаете болтать обо всём.');
      await say('she', 'Слушай… Я прошла в Ростовский медицинский университет — на коммерцию. И в медицинский университет в Екатеринбурге — но на бюджет.', 'think');
      await say('she', 'Не знаю, что выбрать.', 'sad');
      await narr('…'); await sleep(1500);
      await narr('Минутная пауза. Кира смотрит куда-то вдаль и о чём-то думает.');
      F.bench = 'bench2_b';
      await say('she', 'Наверное, поеду в Екатеринбург.', 'normal');
      await say('she', 'Поедешь со мной?', 'blush');
      await choose(['С кайфом, поехали) ♡']);
      await say('he', 'С кайфом, поехали)', 'happy');
      PART.rise(480, 250, 2); AU.sfx('item');
      await say('she', 'Правда?! Ура!', 'love');
      F.bench = 'bench2_c';
      await narr('У Киры будто камень с души упал. Решение принято — и теперь они едут вместе.');
      PART.rise(480, 250, 2); await sleep(1500);
      done('talk'); } }),
  ] });
  await fade(false); alive(run);
  await chapterCard('Начало августа 2025', 'Глава 3. Поедешь со мной?', 'Парк, лавочка и самый важный вопрос этого лета');
  setTasks('Поедешь со мной?', 'начало августа 2025', [['talk', 'Посидеть на лавочке и поговорить']]);
  await talk(async () => { await narr('Кира и Полат вместе приходят в парк.'); });
  await allTasks(); alive(run);
  await blackCard('Так мы решили переехать в Екатеринбург. С этого момента мы искали съёмную квартиру, собирали вещи и пытались упаковать весь дом в один чемодан.');
  await routeGame();
  await giveItem('route');
} },

// ---------------- ГЛАВА 4 ----------------
{ num: 'Глава 4', title: 'Переезд в Екатеринбург', date: 'середина августа 2025', async run(run) {
  F = { box: {}, nb: 0 };
  const SPR = { he: 'polat23', she: 'kira23' };
  const BOXES = [
    ['dish', 'Посуда', 760, async () => { await say('she', 'Посуды на двоих… три тарелки и одна кружка. Маловато 😅', 'think'); await say('he', 'Значит, закажем. Запиши в список.', 'happy'); }],
    ['clothes', 'Одежда', 880, async () => { await narr('Шкаф заполнен за пять минут. Две трети — вещи Киры.'); await say('he', 'Я, кажется, остался с одной полкой.', 'surprised'); await say('she', 'Зато самой удобной 😄', 'happy'); }],
    ['bed', 'Постельное', 1000, async () => { await narr('Кровать застелена, подушки разложены — уже совсем по-домашнему.'); }],
    ['books', 'Пособия по ЕГЭ', 1120, async () => { await say('she', 'Мои пособия по ЕГЭ — биология, химия… Не выбрасывать! Вдруг в меде пригодятся, пока учебников по анатомии нет.', 'think'); await say('he', 'Понял. Ставим на самую почётную полку.', 'happy'); }],
    ['decor', 'Мелочи', 1240, async () => { await narr('Свечка и рамки с фотографиями — сразу видно, что здесь кто-то живёт.'); }],
  ];
  const boxHot = BOXES.map(([k, l, x, fn]) => Hot({ x: x - 38, y: 410, w: 76, h: 64, ix: x - 70, label: 'Распаковать: ' + l, task: true, when: () => !F.box[k], use: async () => { await fn(); F.box[k] = 1; F.nb++; AU.sfx('pop'); PART.rise(x, 400, 1); toast('📦 ' + l + ' — разобрано (' + F.nb + '/5)'); if (F.nb === 5) done('unpack'); } }));
  const drawBoxes = c => { for (const [k, l, x] of BOXES) if (!F.box[k]) { rr(c, x - 36, GY - 40, 72, 58, 3); fs(c, '#d8b07e'); c.fillStyle = 'rgba(120,80,40,.35)'; c.fillRect(x - 36, GY - 28, 72, 4); c.font = '700 15px Caveat'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText(l, x, GY - 2); } };
  setScene('ekbRoom', { px: 1060, pdir: -1, he: 'he_home', she: 'she_home', sx: 1150, spr: SPR, minX: 60, maxX: 1400, fx: drawBoxes, hot: [
    ...boxHot,
    Hot({ x: 1380, y: 260, w: 68, h: 210, ix: 1360, label: 'На кухню →', task: true, when: () => isDone('unpack') && !F.toKitchen, use: async () => { F.toKitchen = true; } }),
  ] });
  await fade(false); alive(run);
  await chapterCard('Середина августа 2025', 'Глава 4. Переезд в Екатеринбург', 'Екатеринбург, съёмная квартира и куча коробок');
  setTasks('Переезд в Екатеринбург', 'Екатеринбург', [['unpack', 'Разобрать коробки'], ['ozon', 'Заказать всё нужное для дома'], ['order', 'Разобрать заказ']]);
  await talk(async () => { await narr('Екатеринбург. Ключи от первой съёмной квартиры — и коробки, коробки, коробки.'); await say('she', 'Ну что, обустраиваемся?', 'happy'); });
  while (!F.toKitchen) { await sleep(120); alive(run); }
  lock(); await fade(true);
  setScene('ekbKitchen', { px: 700, pdir: -1, he: 'he_home', she: 'she_home', sx: 780, spr: SPR, minX: 60, maxX: 1400, hot: [
    Hot({ x: 40, y: 300, w: 360, h: 140, ix: 470, label: 'Заказать на Ozon', task: true, when: () => !isDone('ozon'), use: async () => {
      await say('she', 'Так. Посуда, бытовая химия, всякие мелочи для уюта… Открываю Ozon!', 'happy');
      await ozonGame();
      await say('he', 'Заказывай столько, сколько нужно. Я дам денег.', 'happy'); await say('she', 'Спасибо ♡ Робот-пылесос я тоже взяла!', 'love');
      await narr('Через пару дней заказ уже ждал в пункте выдачи.');
      F.parcel = true; done('ozon'); } }),
    Hot({ x: 560, y: 410, w: 110, h: 70, ix: 700, label: 'Разобрать заказ', task: true, when: () => F.parcel && !isDone('order'), use: async () => {
      await narr('Тарелки — на полку, кружки — к чайнику, губки и средства — под раковину. Квартира с каждой минутой становится всё более уютной.');
      await say('she', 'Вот теперь это правда наш дом.', 'love');
      F.parcel = false; PART.rise(615, 400, 2); done('order'); } }),
  ], fx: c => { if (F.parcel) { rr(c, 570, GY - 50, 100, 70, 4); fs(c, '#d8b07e'); c.fillStyle = '#2f5bd8'; c.fillRect(570, GY - 34, 100, 12); c.font = '700 12px Nunito'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText('ozon', 620, GY - 24); } } });
  await fade(false); free();
  await allTasks(); alive(run);
  await giveItem('key');
} },

// ---------------- ГЛАВА 5 ----------------
{ num: 'Глава 5', title: 'Знакомство с Екатеринбургом', date: 'конец августа 2025', async run(run) {
  F = { seen: {} };
  const S7 = { he: 'polat7', she: 'kira7' }, S8 = { he: 'polat8', she: 'kira8' };
  const scene = async (id, o) => { lock(); await fade(true); setScene(id, o); await fade(false); free(); };
  const wait = async k => { while (!F[k]) { await sleep(120); alive(run); } };
  // --- набережная
  setScene('ekbRiver', { px: 120, he: 'he_city', she: 'she_summer', sx: 50, spr: S7, minX: 40, maxX: 920, hot: [
    Hot({ x: 380, y: 300, w: 300, h: 170, ix: 520, label: 'Прогуляться у реки', task: true, when: () => !isDone('river'), use: async () => {
      face(he, 900); face(she, 900);
      await narr('Вы гуляете по набережной Исети. Вода, ажурные перила, вдалеке — небоскрёбы. Город кажется очень спокойным.');
      await say('she', 'Тут совсем не так, как в Ростове. Но мне нравится.', 'happy');
      await say('he', 'Мне тоже. Главное — с кем гулять.', 'happy');
      done('river'); } }),
    Hot({ x: 890, y: 300, w: 70, h: 170, ix: 900, label: 'К музею →', task: true, when: () => isDone('river') && !F.m1, use: async () => { F.m1 = 1; } }),
  ] });
  await fade(false); alive(run);
  await chapterCard('Конец августа 2025', 'Глава 5. Знакомство с Екатеринбургом', 'Набережная, музей и Екатеринбург с высоты');
  setTasks('Знакомство с Екатеринбургом', 'Екатеринбург', [['river', 'Погулять по набережной'], ['museum', 'Посмотреть картины в музее'], ['tower', 'Подняться на «Высоцкий»'], ['view', 'Посмотреть на город сверху'], ['photo', 'Сфотографироваться']]);
  await talk(async () => { await narr('Пока не началась учёба, вы гуляли по городу и знакомились с ним.'); });
  await wait('m1');
  // --- музей снаружи
  await scene('museumOut', { px: 80, he: 'he_city', she: 'she_summer', sx: 20, spr: S7, minX: 40, maxX: 560, hot: [
    Hot({ x: 430, y: 290, w: 110, h: 120, ix: 470, label: 'Зайти в музей', task: true, when: () => !F.m2, use: async () => { await say('she', 'Зайдём? Хочу посмотреть картины.', 'happy'); F.m2 = 1; } }),
  ] });
  await wait('m2');
  // --- музей внутри
  const ART = [
    ['plane', 30, 490, 'Картина с самолётом', async () => { await say('she', 'Смотри, самолёт на закате. Прямо как мы летели сюда.', 'love'); await say('he', 'Да, правда похоже.', 'happy'); }],
    ['people', 620, 270, 'Люди в золотом', async () => { await narr('Вы долго стоите перед картиной и пытаетесь понять, кто все эти люди и куда они смотрят.'); await say('he', 'Мне кажется, они тоже ищут выход из музея.', 'happy'); }],
    ['red', 1080, 330, 'Красное полотно', async () => { await say('she', 'Интересная картина. Правда, не совсем понятно, что здесь хотели донести.', 'think'); await say('he', 'Может, в этом и смысл — каждый видит что-то своё.', 'normal'); }],
    ['bust', 1630, 310, 'Скульптура', async () => { await say('she', 'Смотри, фигура будто вырастает прямо из корней дерева.', 'think'); await say('he', 'Интересно, сколько времени ушло, чтобы вырезать каждую деталь.', 'normal'); }],
  ];
  await scene('museumIn', { px: 160, he: 'he_city', she: 'she_summer', sx: 80, spr: S7, minX: 60, maxX: 1940, hot: [
    ...ART.map(([k, x, w, l, fn]) => Hot({ x, y: 60, w, h: 260, ix: x + w / 2, label: l, task: true, when: () => !F.seen[k], use: async () => { face(he, x + w / 2); await fn(); F.seen[k] = 1; if (Object.keys(F.seen).length === ART.length) done('museum'); } })),
    Hot({ x: 1900, y: 260, w: 97, h: 210, ix: 1900, label: 'К выходу →', task: true, when: () => isDone('museum') && !F.m3, use: async () => { F.m3 = 1; } }),
  ] });
  await wait('m3');
  lock(); await blackCard('В другой день — новая прогулка.'); $('#fade').classList.add('on');
  // --- «Высоцкий» с улицы
  setScene('vysStreet', { px: 720, pdir: -1, he: 'he_city', she: 'she_summer', sx: 760, spr: S8, minX: 600, maxX: 760, hot: [
    Hot({ x: 500, y: 20, w: 100, h: 300, ix: 640, label: 'Подняться на «Высоцкий»', task: true, when: () => !isDone('tower'), use: async () => {
      await say('she', 'Поднимемся на самый верх?', 'happy'); await say('he', 'Конечно. Почему бы и нет.', 'normal'); done('tower'); F.m4 = 1; } }),
  ] });
  await fade(false); free();
  await wait('m4');
  // --- смотровая площадка
  await scene('vysDeck', { px: 220, he: 'he_city', she: 'she_summer', sx: 320, spr: S8, follow: true, minX: 60, maxX: 900, hot: [
    Hot({ x: 560, y: 150, w: 300, h: 250, ix: 360, label: 'Посмотреть на город', task: true, when: () => !isDone('view'), use: async () => {
      she.follow = false; await walkActor(she, 700); face(she, 900);
      await say('she', 'Ого… Весь город как на ладони! Иди сюда!', 'happy');
      await say('he', 'Я и отсюда отлично вижу.', 'normal');
      await say('she', 'Ты что, боишься высоты?', 'happy');
      await say('he', 'Я? Нет, конечно. Просто… отсюда ракурс лучше.', 'normal');
      await narr('Полат старается выглядеть спокойным, но к стеклу почему-то не подходит.');
      done('view'); } }),
    Hot({ x: 250, y: 200, w: 160, h: 270, ix: 330, label: 'Сфотографироваться', task: true, when: () => isDone('view') && !isDone('photo'), use: async () => {
      await say('she', 'Сфоткаешь меня на фоне города?', 'happy');
      await say('he', 'Конечно. Встань чуть левее… вот так.', 'happy');
      snapPhoto.src = deckPhoto('kira8_front'); await snapPhoto('Кира на «Высоцком» ♡');
      await say('she', 'Теперь ты!', 'happy');
      await say('he', 'Может, не надо?.. Я и так тут всё запомню.', 'normal');
      await say('she', 'Ну одну, на память!', 'love');
      await say('he', 'Ладно. Только не у самого стекла.', 'normal');
      snapPhoto.src = deckPhoto('polat8_front'); await snapPhoto('Полат на «Высоцком»');
      await narr('Полат с облегчением отходит подальше от окна. Но всё-таки улыбается.');
      done('photo'); } }),
  ] });
  await allTasks(); alive(run);
  await giveItem('tower');
} },

// ---------------- ГЛАВА 6 ----------------
{ num: 'Глава 6', title: 'Вечера за изучением анатомии', date: 'осень 2025', async run(run) {
  F = {};
  setScene('ekbRoom', { px: 700, noPlayer: true, fx: c => spr(c, 'sit_pair', 900, GY + 30, 250), hot: [
    Hot({ x: 760, y: 250, w: 280, h: 230, ix: 900, mark: true, label: 'Слушать пересказ', task: true, when: () => !isDone('study'), use: async () => {
      await say('she', 'Так, слушай и проверяй. Решётчатая кость!', 'think');
      await anatomyQuiz();
      await say('she', 'Всё! Решётчатую рассказала 🎉', 'happy');
      done('study'); } }),
    Hot({ x: 760, y: 250, w: 280, h: 230, ix: 900, label: 'Поболтать', task: true, when: () => isDone('study') && !isDone('nick'), use: async () => {
      await say('she', 'Слушай, а как тебя в детстве называли?', 'happy');
      await say('he', 'Младший брат называл меня Палатка.', 'normal');
      await say('she', 'Палатка?! 😂', 'happy');
      await narr('Кира задумывается. Позвоночник по-латыни — columna vertebralis…');
      await say('she', 'Columna vertebralis… Значит, ты — Полатикус вертебралис!', 'happy');
      await say('he', 'Полатикус… что?', 'surprised');
      await say('she', 'Полатикус. Всё, теперь так и буду тебя называть ♡', 'love');
      PART.rise(900, 260, 2);
      done('nick'); } }),
  ] });
  await fade(false); alive(run);
  await chapterCard('Осень 2025', 'Глава 6. Вечера за изучением анатомии', 'Анатомия, пересказы до ночи и одно латинское прозвище');
  setTasks('Вечера за изучением анатомии', 'учёба', [['study', 'Послушать, как Кира рассказывает решётчатую кость'], ['nick', 'Поболтать после пересказа']]);
  await talk(async () => { await narr('Началась учёба. Вечерами Кира рассказывает анатомию, а Полат слушает и проверяет.'); });
  await allTasks(); alive(run);
  await giveItem('card');
} },

// ---------------- ГЛАВА 7 ----------------
{ num: 'Глава 7', title: 'Субботняя традиция', date: 'осень 2025', async run(run) {
  F = {};
  setScene('foodmall', { px: 860, pdir: -1, he: 'he_city', she: 'she_summer', sx: 930, spr: { he: 'polat25', she: 'kira25' }, minX: 60, maxX: 920, hot: [
    Hot({ x: 40, y: 230, w: 260, h: 160, ix: 330, label: 'Сделать заказ', task: true, when: () => !isDone('order'), use: async () => {
      await say('he', 'Тебе как обычно?', 'happy');
      await say('she', 'Конечно! Том ям и бабл ти ♡', 'happy');
      await orderGame();
      await narr('Том ям и бабл ти — для Киры. Курица терияки с рисом и лимонад — для Полата. Как всегда.');
      F.food = true; done('order'); } }),
    Hot({ x: 420, y: 280, w: 220, h: 150, ix: 600, label: 'Сесть за столик', task: true, when: () => isDone('order') && !isDone('talk'), use: async () => {
      face(he, 520); face(she, 520);
      await narr('Вы садитесь за ваш любимый столик. За окном суббота, впереди целый вечер.');
      await say('she', 'Ты не представляешь, что сегодня было на парах!', 'happy');
      const k = await choose(['Рассказывай!', 'Опять анатомия?']);
      if (k === 1) await say('she', 'Анатомия всегда! Но сегодня было кое-что ещё…', 'happy');
      await say('she', 'Преподаватель спросил меня прямо в начале пары — а я всё ответила! Даже то, что мы с тобой повторяли вечером.', 'happy');
      await say('he', 'Я же говорил, что ты всё знаешь. Горжусь тобой.', 'love');
      await say('she', 'А ещё у нас в группе…', 'happy');
      await narr('Кира рассказывает ещё долго — про пары, преподавателей и одногруппников. Полат слушает и доедает свою курицу терияки.');
      PART.rise(520, 280, 2);
      done('talk'); } }),
  ], fx: c => { if (F.food) { c.font = '34px serif'; c.textAlign = 'center'; c.fillText('🍜', 480, 345); c.fillText('🧋', 520, 340); c.fillText('🍗', 575, 345); c.fillText('🍋', 610, 340); } } });
  await fade(false); alive(run);
  await chapterCard('Осень 2025', 'Глава 7. Субботняя традиция', 'Наше место, наш столик и всегда один и тот же заказ');
  setTasks('Субботняя традиция', 'фудмолл', [['order', 'Сделать заказ'], ['talk', 'Поужинать и поболтать']]);
  await talk(async () => { await narr('Каждую субботу вечером вы приходите сюда — это уже традиция.'); });
  await allTasks(); alive(run);
  await giveItem('tomyam');
} },

// ---------------- ГЛАВА 8 ----------------
{ num: 'Глава 8', title: 'Зимние каникулы в Екатеринбурге', date: '25 января 2026', async run(run) {
  F = { tries: 0 };
  setScene('ski', { px: 300, he: 'he_winter', she: 'she_winter', sx: 200, spr: { he: 'ski_p', she: 'ski_k' }, minX: 60, maxX: 900, hot: [
    Hot({ x: 120, y: 240, w: 140, h: 230, ix: 300, label: 'Послушать Киру', task: true, when: () => !isDone('learn'), use: async () => {
      face(she, he.x); face(he, she.x);
      await say('she', 'Так, смотри. Колени чуть согнуты, вес немного вперёд.', 'think');
      await say('he', 'Вперёд? Я же тогда упаду вперёд.', 'surprised');
      await say('she', 'Не упадёшь! Носки лыж — вместе, пятки — в стороны. Это «плуг», им тормозят.', 'happy');
      await say('she', 'И палками отталкивайся, а не опирайся на них всем весом.', 'normal');
      await say('he', 'Колени, вес, плуг, палки… Понял. Наверное.', 'normal');
      done('learn'); } }),
    Hot({ x: 380, y: 280, w: 300, h: 190, ix: 360, label: 'Попробовать съехать', task: true, when: () => isDone('learn') && !isDone('ride'), use: async () => {
      F.tries++; face(he, 900); he.front = false;
      if (F.tries < 3) {
        await walkActor(he, 520 + F.tries * 40);
        he.hidden = true; F.fall = { x: he.x }; AU.sfx('no');
        await say('he', F.tries === 1 ? 'Ой-ой-ой…' : 'Да как так-то!', 'surprised');
        await say('she', F.tries === 1 ? 'Ничего! Все падают в первый раз. Колени согни!' : 'Почти! Вес вперёд, не бойся!', 'happy');
        F.fall = null; he.hidden = false; he.x = he.tx = 360; he.dir = 1;
        toast('Попробуй ещё раз 💪');
      } else {
        await narr('Колени согнуты, вес вперёд, палки работают…');
        he.tx = 880; while (Math.abs(he.x - 880) > 3) await sleep(30);
        AU.sfx('item'); PART.rise(880, 250, 2);
        await say('he', 'Получилось! Я еду! Я доехал!', 'happy');
        she.follow = true;
        await say('she', 'Ура! Я же говорила, что у тебя получится! ♡', 'love');
        done('ride');
      } } }),
  ], fx: c => { if (F.fall) spr(c, 'ski_p_fall', F.fall.x, GY + 4, 380); } });
  he.dir = 1;
  await fade(false); alive(run);
  await chapterCard('25 января 2026', 'Глава 8. Зимние каникулы в Екатеринбурге', 'Кира учит Полата кататься на лыжах');
  setTasks('Зимние каникулы в Екатеринбурге', '25 января 2026', [['learn', 'Послушать, как Кира объясняет'], ['ride', 'Съехать с горки']]);
  await talk(async () => { await narr('Зима, склон и солнце. Кира катается давно, а Полат встал на лыжи впервые.'); });
  await allTasks(); alive(run);
  await narr('Не обошлось без трудностей, но в итоге Полат освоил этот вид спорта. И в этот день вы были очень, очень счастливы ♡');
  await giveItem('ski');
} },

// ---------------- ГЛАВА 9 ----------------
{ num: 'Глава 9', title: 'Парк альпак в Екатеринбурге', date: '19 февраля 2026', async run(run) {
  F = { feeding: false, chew: 0, who: null, crumbs: [] };
  const fx = (c, t) => {
    // пар изо рта и снежинки
    c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 50; i++) { const x = (i * 97 + t * 15 * (1 + i % 3)) % 960, y = (i * 53 + t * 40 * (1 + i % 2)) % 540; ell(c, x, y, 1.6, 1.6); c.fill(); }
    if (F.pose) {
      const k = G.scene.ch / 690, d = (n, x) => spr(c, n, x, GY + 6, IMG['spr/' + n + '.png'] ? IMG['spr/' + n + '.png'].height * k : 300);
      if (F.pose === 1) { d('pose9_kira', 610); d('pose9_pcam', 220); } else { d('pose9_polat', 610); d('pose9_kcam', 220); }
      if (F.flash > 0) { c.fillStyle = `rgba(255,255,255,${F.flash})`; c.fillRect(0, 0, 960, 540); F.flash -= 0.06; }
    }
    if (!F.feeding) return;
    const H = G.scene.ch, kb = F.who === 'k' && F.chew > 0 ? Math.sin(F.chew * 25) * 2 : 0, pb = F.who === 'p' && F.chew > 0 ? Math.sin(F.chew * 25) * 2 : 0;
    spr(c, 'feed10_k', 300, GY + 6 + kb, H * 612 / 639);
    spr(c, 'feed10_p', 640, GY + 6 + pb, H * 651 / 639);
    for (const p of F.crumbs) { p.a -= 0.02; p.x += p.vx; p.y += p.vy; p.vy += 0.15; c.globalAlpha = Math.max(0, p.a); if (p.h) heart(c, p.x, p.y, 1.3, '#f4a7b4'); else { c.fillStyle = '#d8c07a'; c.fillRect(p.x, p.y, 4, 3); } c.globalAlpha = 1; }
    F.crumbs = F.crumbs.filter(p => p.a > 0);
    if (F.chew > 0) { F.chew -= 0.03; c.font = '700 30px Caveat'; c.fillStyle = '#c0546a'; c.textAlign = 'center'; c.globalAlpha = Math.min(1, F.chew); c.fillText('хрум-хрум', F.who === 'k' ? 330 : 700, 200 - (1 - F.chew) * 30); c.globalAlpha = 1; }
  };
  setScene('alpacaW', { px: 140, he: 'he_winter', she: 'she_winter', sx: 60, spr: { he: 'polat10', she: 'kira10' }, fx, minX: 40, maxX: 900, hot: [
    Hot({ x: 40, y: 260, w: 200, h: 200, ix: 260, label: 'Погреться под навесом', task: true, when: () => !isDone('warm'), use: async () => {
      await narr('Больше минус десяти. Щёки щиплет, пальцы мёрзнут — но под гирляндами почему-то очень тепло.');
      await say('she', 'Холодно, но так уютно! Как в зимней сказке.', 'happy');
      await say('he', 'Сказка — да. Но шапку я не сниму ни за что.', 'happy');
      done('warm'); } }),
    Hot({ x: 560, y: 230, w: 360, h: 240, ix: 520, label: 'Покормить альпак', task: true, when: () => isDone('warm') && !isDone('feed'), use: async () => {
      await say('she', 'Смотри, они сами подошли к забору! Покормим?', 'happy');
      await fade(true); F.feeding = true; he.hidden = true; she.on = false; $('#tasks').style.visibility = 'hidden'; await fade(false);
      await new Promise(res => {
        let n = 0; const box = $('#choices'); box.innerHTML = '';
        const mk = (who, cls) => { const b = document.createElement('button'); b.className = 'btn' + cls; b.onclick = e => { e.stopPropagation(); feed(who); }; box.appendChild(b); return b; };
        const bk = mk('k', ' main'), bp = mk('p', '');
        const upd = () => { bk.textContent = `🥕 Кира кормит ламу (${n}/6)`; bp.textContent = `🥕 Полат кормит альпаку (${n}/6)`; };
        const feed = who => { n++; upd(); AU.sfx('pop'); F.who = who; F.chew = 1.2; const x = who === 'k' ? 300 : 670; for (let i = 0; i < 6; i++) F.crumbs.push({ x, y: 250, vx: (Math.random() - .5) * 3, vy: -Math.random() * 2, a: 1, h: i % 3 === 0 }); if (n >= 6) { box.innerHTML = ''; setTimeout(() => { AU.sfx('item'); res(); }, 1200); } };
        upd();
      });
      await say('she', 'Она ест прямо с руки! Какие же они пушистые.', 'love');
      await say('he', 'И тёплые, наверное. Им-то мороз не страшен.', 'happy');
      await fade(true); F.feeding = false; $('#tasks').style.visibility = ''; he.hidden = false; she.on = true; he.x = he.tx = 520; she.x = she.tx = 440; await fade(false);
      done('feed'); } }),
    Hot({ x: 1080 / 1.742, y: 120, w: 160, h: 140, ix: 760, label: 'Олени', task: true, when: () => isDone('feed') && !isDone('deer'), use: async () => {
      face(he, 760); face(she, 760);
      await narr('А в соседнем вольере — олени! Настоящие, с рогами и инеем на шерсти.');
      await say('she', 'Олени! Я их так близко никогда не видела.', 'surprised');
      await say('he', 'Я тоже никогда не видел.', 'love');
      PART.rise(600, 260, 2);
      done('deer'); } }),
    Hot({ x: 380, y: 250, w: 200, h: 220, ix: 300, label: 'Сфотографироваться', task: true, when: () => isDone('deer') && !isDone('photo'), use: async () => {
      await say('she', 'Сфоткай меня с альпаками! Пока пальцы не замёрзли.', 'happy');
      await fade(true); F.pose = 1; he.hidden = true; she.on = false; await fade(false);
      await say('he', 'Стой, не двигайся… Так, ещё одну. Готово!', 'happy');
      F.flash = 1; AU.sfx('ok'); await sleep(400);
      snapPhoto.src = scenePhoto('bg/alpaca_winter.jpg', 'kira10_front', 640, 'photo9_kira'); await snapPhoto('Кира и альпаки ♡');
      await say('he', 'Сфоткай меня тоже, пожалуйста.', 'normal');
      await fade(true); F.pose = 2; await fade(false);
      await say('she', 'Конечно! Улыбнись… Идеально.', 'love');
      F.flash = 1; AU.sfx('ok'); await sleep(400);
      snapPhoto.src = scenePhoto('bg/alpaca_winter.jpg', 'polat10_front', 760, 'photo9_polat'); await snapPhoto('Полат в ушанке и альпаки');
      await fade(true); F.pose = 0; he.hidden = false; she.on = true; await fade(false);
      done('photo'); } }),
  ] });
  await fade(false); alive(run);
  await chapterCard('19 февраля 2026', 'Глава 9. Парк альпак в Екатеринбурге', 'Минус десять, гирлянды и самые пушистые жители Урала');
  setTasks('Парк альпак в Екатеринбурге', '19 февраля 2026', [['warm', 'Погреться под навесом'], ['feed', 'Покормить альпак'], ['deer', 'Посмотреть на оленей'], ['photo', 'Сфотографировать друг друга']]);
  await talk(async () => { await narr('Ферма альпак под Екатеринбургом. Мороз больше минус десяти — но вам всё равно.'); });
  await allTasks(); alive(run);
  await narr('Было очень холодно. Но вам так понравилось, что про мороз вы вспомнили только в машине.');
  await giveItem('winterfarm');
} },

// ---------------- ГЛАВА 10 ----------------
{ num: 'Глава 10', title: 'Возвращение в Ростов-на-Дону', date: 'февраль 2026', async run(run) {
  F = { n: 0, packed: {} };
  const ITEMS = [
    ['wardrobe', 'Вещи из шкафа', 1130, 80, 200, 380, async () => { await narr('Шкаф пустеет на глазах. Как всё это помещалось сюда полгода назад — загадка.'); }],
    ['shelf', 'Декор со стеллажа', 350, 80, 230, 250, async () => { await say('she', 'Рамки, свечи, мелочи — всё берём.', 'normal'); }],
    ['ege', 'Пособия по ЕГЭ', 1180, 380, 260, 120, async () => { await say('she', 'Пособия тоже забираем. Мало ли.', 'normal'); await say('he', 'Конечно. Почётная полка ждёт их и в Ростове.', 'happy'); }],
  ];
  const hot = ITEMS.map(([k, l, x, y, w, h, fn]) => Hot({ x, y, w, h, ix: Math.min(1380, Math.max(80, x + w / 2)), label: 'Упаковать: ' + l, task: true, when: () => !F.packed[k], use: async () => { await fn(); F.packed[k] = 1; F.n++; AU.sfx('pop'); toast('📦 ' + l + ' — в коробке (' + F.n + '/3)'); if (F.n === 3) done('pack'); } }));
  const talkHot = Hot({ x: 0, y: 250, w: 60, h: 220, label: 'Поговорить с Кирой', task: true, when: () => isDone('pack') && !isDone('talk'), use: async () => {
    face(he, she.x); face(she, he.x);
    await say('she', 'Извини, пожалуйста, что так получилось. Я правда не думала, что отчислюсь…', 'sad');
    await say('he', 'Ты ни в чём не виновата. Это твой жизненный путь — и он не обязан быть прямым.', 'normal');
    await say('he', 'Ты попробовала, поняла, что это не твоё, — это тоже смелость. А я рядом, куда бы ты ни пошла.', 'happy');
    await say('she', 'Как хорошо, что ты у меня есть ♡', 'love');
    await fade(true); F.hug = (he.x + she.x) / 2; he.hidden = true; she.on = false; await fade(false);
    PART.rise(F.hug, 200, 3); await narr('Полат крепко обнимает Киру.');
    await fade(true); F.hug = 0; he.hidden = false; she.on = true; await fade(false);
    done('talk'); } });
  hot.push(talkHot);
  hot.push(Hot({ x: 0, y: 240, w: 70, h: 230, ix: 70, label: '← Поехали домой', task: true, when: () => isDone('talk') && !isDone('go'), use: async () => { done('go'); } }));
  setScene('ekbRoom', { px: 760, he: 'he_home', she: 'she_home', sx: 680, spr: { he: 'polat23', she: 'kira23' }, minX: 60, maxX: 1400, hot, fx: (c, t) => {
    talkHot.x = she.x - 30; talkHot.ix = she.x + 85 * (he.x >= she.x ? 1 : -1);
    if (F.hug) { const im = IMG['spr/hug10.png']; if (im) { const h = (G.scene.ch || 235) * 1.0, w = im.width * h / im.height; c.drawImage(im, F.hug - w / 2, GY + 4 - h, w, h); } }
    for (let i = 0; i < F.n; i++) { const x = 820 + (i % 2) * 80, y = GY - 40 - Math.floor(i / 2) * 50; rr(c, x, y, 74, 50, 3); fs(c, i % 2 ? '#cfa572' : '#d8b07e'); c.fillStyle = 'rgba(120,80,40,.35)'; c.fillRect(x, y + 10, 74, 4); }
    if (F.n) { c.font = '700 16px Caveat'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('Наше ♡', 897, GY + 24); }
  } });
  await fade(false); alive(run);
  await chapterCard('Февраль 2026', 'Глава 10. Возвращение в Ростов-на-Дону', 'Иногда планы меняются. Главное — не меняется');
  setTasks('Возвращение в Ростов-на-Дону', 'февраль 2026', [['pack', 'Упаковать наши вещи'], ['talk', 'Поговорить с Кирой'], ['go', 'Отправиться домой']]);
  await talk(async () => { await narr('Снова коробки — только теперь их собирают, чтобы уехать: одежду, декор и всё наше.'); });
  await allTasks(); alive(run);
  await routeGame(true);
  await giveItem('home');
} },

// ---------------- ГЛАВА 11 ----------------
{ num: 'Глава 11', title: 'Милый дом', date: 'Ростов-на-Дону', async run(run) {
  F = { mom: 'mom_front', momX: 230, hug: false, kiss: 0, inside: 0, opened: 0 };
  const MH = 300 * 0.9;
  const fxSt = (c, t) => {
    if (F.hug) {
      const im = IMG['spr/hug3.png']; if (im) { const h = 500, w = im.width * h / im.height; c.drawImage(im, 480 - w / 2, 545 - h, w, h); }
      if (F.kiss > 0) { F.kiss -= 0.012; c.globalAlpha = Math.min(1, F.kiss); c.font = '700 34px Caveat'; c.fillStyle = '#c0546a'; c.textAlign = 'center'; c.fillText('чмок!', 400 - (1 - F.kiss) * 20, 120 - (1 - F.kiss) * 30); c.fillText('чмок!', 600 + (1 - F.kiss) * 20, 110 - (1 - F.kiss) * 30); c.globalAlpha = 1; }
      return;
    }
    spr(c, F.mom, F.momX, GY + 4, MH * (F.mom === 'mom_open' ? 0.99 : 1));
    if (F.mom === 'mom_joy') for (let i = 0; i < 2; i++) { const p = (t * 0.9 + i * 0.5) % 1; c.globalAlpha = 1 - p; c.fillStyle = '#9fd0f0'; ell(c, F.momX - 6 + i * 16, GY + 4 - MH * 0.83 + p * 26, 2.2, 3.2); c.fill(); c.globalAlpha = 1; }
  };
  const momHot = Hot({ x: 170, y: 190, w: 120, h: 280, ix: 330, label: 'Мама!', task: true, when: () => !isDone('mom'), use: async () => {
    face(he, F.momX); face(she, F.momX);
    F.mom = 'mom_joy';
    await say('mom', 'Приехали! Мои родные…', 'happy');
    await narr('Мама плачет от радости — и даже не пытается это скрыть.');
    await say('mom', 'Как же я по вам скучала!', 'happy');
    await say('she', 'Мама! Мы тоже очень-очень скучали!', 'love');
    F.mom = 'mom_open';
    await say('mom', 'Идите сюда, дайте я вас обниму!', 'happy');
    await fade(true); F.hug = true; he.hidden = true; she.on = false; await fade(false);
    await narr('Мама обнимает вас обоих сразу — крепко-крепко.');
    F.kiss = 1.2; AU.sfx('pop'); PART.rise(480, 200, 2);
    await say('mom', 'И тебя расцелую, и тебя! Как хорошо, что вы дома.', 'happy');
    await say('he', 'Мы тоже очень рады вас видеть ♡', 'happy');
    await fade(true); F.hug = false; F.mom = 'mom_front'; he.hidden = false; she.on = true; he.x = he.tx = 470; she.x = she.tx = 400; face(he, 0); face(she, 0); await fade(false);
    done('mom'); } });
  setScene('station', { px: 820, pdir: -1, he: 'he_winter', she: 'she_winter', sx: 900, sdir: -1, spr: { he: 'polat10', she: 'kira10' }, fx: fxSt, minX: 340, maxX: 900, hot: [momHot,
    Hot({ x: 140, y: 230, w: 260, h: 240, ix: 360, label: 'Поехали домой', task: true, when: () => isDone('mom') && !isDone('go'), use: async () => { await say('mom', 'Поехали скорее домой!', 'happy'); done('go'); } }),
  ] });
  await fade(false); alive(run);
  await chapterCard('Ростов-на-Дону', 'Глава 11. Милый дом', 'Дом — это там, где тебя ждут');
  setTasks('Милый дом', 'Ростов-на-Дону', [['mom', 'Встретиться с мамой'], ['go', 'Поехать домой'], ['carry', 'Занести коробки'], ['unpack', 'Разобрать вещи']]);
  await talk(async () => { await narr('Ростов. Вокзал. Вас уже ждут.'); });
  while (!isDone('go')) { await sleep(200); alive(run); }
  await fade(true); alive(run);
  const BOX = [['Одежда', 'Одежда — в шкаф. Наконец-то не в чемоданах.'], ['Рамки и свечи', 'Рамки и свечи — на полки. Сразу стало уютно.'], ['Мелочи', 'Мелочи расставлены по своим местам.'], ['Пособия по ЕГЭ', 'Пособия по ЕГЭ тоже приехали. Пусть стоят на почётном месте.']];
  const drawBox = (c, x, y, k) => { rr(c, x, y, 74, 50, 3); fs(c, k % 2 ? '#cfa572' : '#d8b07e'); c.fillStyle = 'rgba(120,80,40,.35)'; c.fillRect(x, y + 10, 74, 4); };
  setScene('living', { px: 420, he: 'he_home', she: 'she_home', sx: 340, spr: { he: 'polat12', she: 'kira12' }, minX: 60, maxX: 1750, fx: (c, t) => {
    for (let i = 0; i < 4 - F.inside; i++) drawBox(c, 720 + (i % 2) * 78, GY - 44 - Math.floor(i / 2) * 50, i);
    for (let i = 0; i < F.inside - F.opened; i++) drawBox(c, 1260 + (i % 2) * 78, GY - 44 - Math.floor(i / 2) * 50, i + 1);
  }, hot: [
    Hot({ x: 710, y: 320, w: 170, h: 150, ix: 640, label: 'Занести коробку', task: true, when: () => F.inside < 4, use: async () => {
      F.inside++; AU.sfx('pop'); toast('📦 Коробка ' + F.inside + '/4 — в комнате');
      if (F.inside === 1) await say('he', 'Тяжёлая… Это точно не пособия по ЕГЭ?', 'happy');
      if (F.inside === 4) { await say('she', 'Всё! Последняя.', 'happy'); done('carry'); } } }),
    Hot({ x: 1250, y: 320, w: 170, h: 150, ix: 1200, label: 'Разобрать коробку', task: true, when: () => F.inside > F.opened, use: async () => {
      const [n, txt] = BOX[F.opened]; F.opened++; AU.sfx('pop'); await narr(txt); toast('✓ ' + n + ' (' + F.opened + '/4)');
      if (F.opened === 4) done('unpack'); } }),
  ] });
  await fade(false); alive(run);
  await talk(async () => { await narr('Наша квартира в Ростове. Коробки ждут у двери.'); await say('she', 'Ну что, заносим и разбираем?', 'happy'); });
  await allTasks(); alive(run);
  await narr('Коробки разобраны. Мы дома ♡');
  await giveItem('box');
} },

// ---------------- ГЛАВА 12 ----------------
{ num: 'Глава 12', title: 'Кукутий', date: 'дома', async run(run) {
  F = { wx: 420, wd: 1 };
  const bedroom = (px) => setScene('bedroom', { px: px ?? 620, he: 'he_home', she: 'she_home', sx: (px ?? 620) - 80, spr: { he: 'polat12', she: 'kira12' }, minX: 120, maxX: 900, hot: [
    Hot({ x: 250, y: 330, w: 380, h: 140, ix: 660, label: 'Вечер с Reels', task: true, when: () => !isDone('reels'), use: async () => {
      await say('she', 'Полежим, полистаем Reels или Тик Ток?', 'happy'); await say('he', 'Давай. Только ты листаешь.', 'happy');
      await fade(true); setScene('bed', { noPlayer: true, fx: (c) => { const im = IMG['spr/reels_bed12.png']; if (im) { const w = 470, h = im.height * w / im.width; c.drawImage(im, 560 - w / 2, 548 - h, w, h); } } }); await fade(false);
      await narr('Вечер. Вы лежите вдвоём и листаете Reels.');
      await reelsGame();
      await narr('Смеётесь так, что Вилли, кажется, тоже улыбается.');
      await fade(true); bedroom(); await fade(false); done('reels'); } }),
    Hot({ x: 800, y: 230, w: 150, h: 120, ix: 760, label: 'Покормить Вилли', task: true, when: () => !isDone('feed'), use: async () => { await willyCare('feed'); done('feed'); } }),
    Hot({ x: 800, y: 230, w: 150, h: 120, ix: 760, label: 'Подменить воду', task: true, when: () => isDone('feed') && !isDone('water'), use: async () => { await willyCare('water'); done('water'); } }),
    Hot({ x: 800, y: 230, w: 150, h: 120, ix: 760, label: 'Взять Вилли на кровать', task: true, when: () => isDone('water') && !isDone('walk'), use: async () => {
      await say('she', 'Вилли, пойдём погуляем?', 'happy');
      F.walkT = 0;
      await fade(true); setScene('bed', { noPlayer: true, fx: (c, t) => {
        F.wx += F.wd * 0.6; if (F.wx > 820 || F.wx < 400) F.wd *= -1;
        const fr = 1 + Math.floor(t * 8) % 8, im = IMG['spr/willy_' + fr + '.png'];
        if (im) { const w = 95, h = im.height * w / im.width; c.save(); c.translate(F.wx, 486 - (F.wx - 400) * 0.02); if (F.wd < 0) c.scale(-1, 1); c.drawImage(im, -w / 2, -h, w, h); c.restore(); }
      } }); void 0; await fade(false);
      await narr('Иногда мы берём Вилли на кровать — пусть погуляет рядом с нами.');
      await say('willy', 'Мягко. Тепло. Одобряю.', 'normal');
      await say('she', 'Смотри, как он деловито шагает!', 'love');
      await say('he', 'Хозяин кровати вышел на обход.', 'happy');
      await fade(true); void 0; bedroom(); await fade(false); done('walk'); } }),
  ] });
  bedroom();
  await fade(false); alive(run);
  await chapterCard('Дома', 'Глава 12. Кукутий', 'Reels, уют и самый спокойный член семьи');
  setTasks('Кукутий', 'дома', [['reels', 'Вечер с Reels'], ['feed', 'Покормить Вилли'], ['water', 'Подменить часть воды'], ['walk', 'Взять Вилли на кровать']]);
  await talk(async () => { await narr('Обычные дни дома. Наша комната — и аквариум Вилли у стены.'); });
  await allTasks(); alive(run);
  await talk(async () => { await say('willy', 'Сытый, чистый и нагулянный. Вот это сервис!', 'normal'); });
  await giveItem('badge');
} },

// ---------------- ГЛАВА 13 ----------------
{ num: 'Глава 13', title: 'Пить кофе', date: 'возле дома', async run(run) {
  F = { table: false };
  setScene('pkOut', { px: 220, he: 'he_city', she: 'she_jacket', sx: 140, spr: { he: 'polat13', she: 'kira13' }, minX: 60, maxX: 900, hot: [
    Hot({ x: 735, y: 300, w: 230, h: 170, ix: 680, label: 'Зайти в «Пить кофе»', task: true, when: () => !isDone('in'), use: async () => { await say('she', 'Наше место ♡', 'happy'); done('in'); } }),
  ] });
  await fade(false); alive(run);
  await chapterCard('Возле дома', 'Глава 13. Пить кофе', 'Кофейня у парка, где мы разговариваем обо всём');
  setTasks('Пить кофе', 'возле дома', [['in', 'Зайти в кофейню'], ['order', 'Сделать заказ'], ['talk', 'Сесть и поговорить']]);
  await talk(async () => { await narr('«Пить кофе» — кофейня совсем рядом с домом, возле парка. Мы здесь частые гости.'); });
  while (!isDone('in')) { await sleep(200); alive(run); }
  await fade(true); alive(run);
  const inside = () => setScene('pkIn', { px: 560, he: 'he_city', she: 'she_jacket', sx: 480, spr: { he: 'polat13', she: 'kira13' }, minX: 80, maxX: 900, fx: (c) => {
    if (!F.table) return; const im = IMG['spr/' + (F.table === 2 ? 'table13b' : 'table13a') + '.png']; if (im) { const w = 640, h = im.height * w / im.width; c.drawImage(im, 480 - w / 2, 540 - h + 4, w, h); } }, hot: [
    Hot({ x: 60, y: 280, w: 520, h: 190, ix: 420, label: 'Сделать заказ', task: true, when: () => !isDone('order'), use: async () => {
      face(he, 200); face(she, 200);
      await say('he', 'Тебе как обычно?', 'happy');
      const k = await choose(['Боул с лососем и колу без сахара', 'Боул с лососем и кофе']);
      await say('she', k === 0 ? 'Как обычно: боул с лососем и колу без сахара.' : 'Боул с лососем. И кофе — сегодня хочется кофе.', 'happy');
      await say('she', 'А ты что будешь?', 'normal');
      await say('he', 'Сырную пиццу, как обычно.', 'happy');
      const p = await choose(['…и пасту', '…и что-нибудь новенькое']);
      await say('he', p === 0 ? 'И пасту. Сегодня хочется пасты.' : 'И ещё что-нибудь новое. Надо же всё меню попробовать.', 'happy');
      await narr('Полат каждый раз берёт что-то новое. Но сырная пицца в заказе — всегда.');
      done('order'); } }),
    Hot({ x: 640, y: 300, w: 300, h: 170, ix: 620, label: 'Сесть за столик', task: true, when: () => isDone('order') && !isDone('talk'), use: async () => {
      await fade(true); F.table = true; he.hidden = true; she.on = false; await fade(false);
      await narr('Вы садитесь за столик — и, как обычно, разговариваете обо всём на свете.');
      const k = await choose(['О планах на выходные', 'О том, что смешного видели за день', 'О мечтах']);
      if (k === 0) { await say('she', 'Может, в выходные в парк? Тут же рядом.', 'happy'); await say('he', 'А потом снова сюда. За пиццей.', 'happy'); }
      else if (k === 1) { await say('she', 'Я сегодня видела Reels — я тебе его потом покажу, ты умрёшь.', 'happy'); await say('he', 'Ты мне его уже три раза отправила ♡', 'happy'); }
      else { await say('she', 'Иногда думаю, как всё у нас будет через пару лет…', 'think'); await say('he', 'Хорошо будет. Главное — вместе.', 'love'); }
      await narr('Пицца остывает, кофе заканчивается, а разговор — нет.');
      F.table = 2; await sleep(400);
      await narr('А потом ты просто кладёшь голову ему на плечо. И можно долго ничего не говорить ♡');
      await fade(true); F.table = false; he.hidden = false; she.on = true; await fade(false);
      done('talk'); } }),
  ] });
  inside();
  await fade(false); alive(run);
  await allTasks(); alive(run); void 0;
  await talk(async () => { await thanksPisi(); });
  await giveItem('pitkofe');
} },

// ---------------- ГЛАВА 14 ----------------
{ num: 'Глава 14', title: 'Киноцентр «Большой»', date: 'Ростов-на-Дону', async run(run) {
  F = { stage: 0, snack: [] };
  const fx = (c, t) => {
    if (!F.stage) return;
    c.fillStyle = 'rgba(10,6,16,.55)'; c.fillRect(0, 0, 960, 540);
    const g = 0.55 + Math.sin(t * 3) * 0.08 + Math.sin(t * 7.3) * 0.05; c.fillStyle = `rgba(200,190,255,${g * 0.35})`; c.fillRect(432, 82, 470, 230);
    const im = IMG['spr/' + (F.stage === 1 ? 'seats14' : 'card14') + '.png'];
    if (im) { const w = F.stage === 1 ? 560 : 720, h = im.height * w / im.width; c.drawImage(im, 480 - w / 2, 548 - h, w, h); }
    if (F.stage === 1) { c.font = '34px serif'; c.textAlign = 'center'; F.snack.forEach((e, i) => c.fillText(e, 300 + i * 360, 520)); }
  };
  setScene('cinema', { px: 720, pdir: -1, he: 'he_city', she: 'she_jacket', sx: 800, sdir: -1, spr: { he: 'polat14', she: 'kira14' }, minX: 520, maxX: 860, fx, hot: [
    Hot({ x: 760, y: 360, w: 180, h: 120, ix: 700, label: 'Взять вкусняшки', task: true, when: () => !isDone('snack'), use: async () => {
      await say('he', 'Какой попкорн берём сегодня?', 'happy');
      const k = await choose(['Шоколадный 🍫', 'Карамельный', 'Сырный', 'Два разных — попробуем оба!']);
      F.snack = k === 3 ? ['🍿', '🍿'] : ['🍿'];
      await say('she', ['Шоколадный! И ещё чего-нибудь вкусненького.', 'Карамельный — классика. И газировку.', 'Сырный! И начос, если можно.', 'Давай два разных, будем меняться ♡'][k], 'happy');
      await narr('Попкорн, газировка и всякие вкусности — без этого кино не кино.');
      done('snack'); } }),
    Hot({ x: 420, y: 80, w: 480, h: 230, ix: 640, label: 'Сесть и смотреть фильм', task: true, when: () => isDone('snack') && !isDone('film'), use: async () => {
      await fade(true); F.stage = 1; he.hidden = true; she.on = false; await fade(false);
      await narr('Свет гаснет. Вы садитесь рядом, и начинается фильм.');
      await say('she', '(шёпотом) Мне уже нравится.', 'happy');
      await say('he', '(шёпотом) Тебе всегда нравится, когда попкорн шоколадный.', 'happy');
      await narr('Два часа пролетают незаметно. Попкорн заканчивается где-то на середине — как всегда.');
      done('film'); } }),
    Hot({ x: 300, y: 300, w: 360, h: 200, ix: 640, label: 'Подарить открытку', task: true, when: () => isDone('film') && !isDone('card'), use: async () => {
      F.stage = 2; await sleep(300);
      await say('she', 'Подожди, у меня для тебя кое-что есть…', 'love');
      await say('he', 'Ой, ещё одна открытка! ♡', 'surprised');
      await cardView('cg/card_mice.jpg', 'Нарисовано Кирой — для Полата ♡');
      await say('he', 'Спасибо тебе. Ты рисуешь их уже больше года — и до сих пор не перестаёшь.', 'love');
      await say('he', 'Я храню каждую. Это наша традиция, и я её очень люблю.', 'love');
      await say('she', 'Значит, будут ещё ♡', 'happy');
      await fade(true); F.stage = 0; he.hidden = false; she.on = true; he.x = he.tx = 720; she.x = she.tx = 640; await fade(false);
      done('card'); } }),
  ] });
  await fade(false); alive(run);
  await chapterCard('Ростов-на-Дону', 'Глава 14. Киноцентр «Большой»', 'Попкорн, фильм и открытка, нарисованная от руки');
  setTasks('Киноцентр «Большой»', 'Ростов-на-Дону', [['snack', 'Взять попкорн и вкусняшки'], ['film', 'Посмотреть фильм'], ['card', 'Подарить открытку']]);
  await talk(async () => { await narr('Кино — одно из наших любимых занятий. Зал почти пустой, места в середине ряда.'); });
  await allTasks(); alive(run);
  await talk(async () => {
    await thanksPisi();
    await say('she', 'Слушай, а давай поедем помоем машину?', 'happy');
    await say('he', 'Давай! Она уже давно заслужила.', 'happy');
  });
  await giveItem('postcard');
} },

// ---------------- ГЛАВА 15 ----------------
{ num: 'Глава 15', title: '🚙', date: 'Ростов-на-Дону', async run(run) {
  F = {};
  $('#fade').classList.remove('on'); await blackCard('В сентябре Кире подарили машину.<br>Мы часто катаемся на ней,<br>и она уже стала членом нашей семьи ♡');
  $('#fade').classList.add('on'); alive(run);
  setScene('micraSt', { px: 700, pdir: -1, he: 'he_city', she: 'she_jacket', sx: 780, sdir: -1, spr: { he: 'polat14', she: 'kira14' }, minX: 520, maxX: 1020,
    fx: (c) => { const im = IMG['spr/car_side.png']; if (im) { const w = 380, h = w * im.height / im.width; c.save(); c.translate(320, 402); c.scale(-1, 1); c.drawImage(im, -w / 2, -h, w, h); c.restore(); } },
    hot: [
    Hot({ x: 140, y: 270, w: 360, h: 140, ix: 520, label: 'Голубая Micra', task: true, when: () => !isDone('drive'), use: async () => {
      await say('she', 'Я за рулём! Только очки надену.', 'happy'); she.glasses = true;
      await say('he', 'Конечно.', 'happy');
      const r = await driveGame(); alive(run);
      await say('she', r.splash ? `Собрали ${r.hearts} ♡ — и пару люков. Самое время на мойку!` : `Собрали ${r.hearts} ♡ и ни одного люка!`, 'happy');
      done('drive');
      await washGame(r.splash); alive(run);
      await say('he', 'После мойки она всегда выглядит ещё красивее.', 'happy');
      she.glasses = false; done('wash'); } }),
  ] });
  await fade(false); alive(run);
  await chapterCard('Ростов-на-Дону', 'Глава 15. 🚙', 'Наша голубая Micra');
  setTasks('🚙', 'Ростов-на-Дону', [['drive', 'Доехать до мойки'], ['wash', 'Помыть машину']]);
  await talk(async () => { await narr('Наша голубая Micra уже ждёт. Едем на мойку!'); });
  await allTasks(); alive(run);
  await giveItem('micra');
} },

// ---------------- ГЛАВА 16 ----------------
{ num: 'Глава 16', title: 'Семья Полата', date: 'Сочи', async run(run) {
  const H = 330;
  // все встречающие сразу видны в кадре
  const N = {
    dog:  { s: 'dog', x: 350, tx: 350, h: 0.3, dir: -1 },
    bro:  { s: 'bro16', x: 430, tx: 430, h: 0.97, dir: -1 },
    dav:  { s: 'dav16', x: 510, tx: 510, h: 0.9, dir: -1 },
    mom:  { s: 'mom16', x: 600, tx: 600, h: 0.9, dir: -1 },
    gma:  { s: 'gma16', x: 690, tx: 690, h: 0.86, dir: -1 },
    gpa:  { s: 'gpa16', x: 775, tx: 775, h: 0.9, dir: -1 },
    step: { s: 'step16', x: 870, tx: 870, h: 1.0, dir: -1 },
  };
  F = { room: 'cabin', bark: 0, who: [] };
  const fx = (c, t) => {
    const list = Object.entries(N).filter(([k]) => F.who.includes(k)).sort((p, q) => p[1].x - q[1].x);
    for (const [k, n] of list) {
      const mv = Math.abs(n.tx - n.x) > 2; if (mv) { const d = Math.sign(n.tx - n.x); n.x += d * (k === 'dog' ? 6 : 2.2); n.dir = d; }
      let name;
      if (k === 'dog') name = mv ? (Math.floor(t * 8) % 2 ? 'dog_walk' : 'dog_walk2') : (F.bark > 0 ? 'dog_beg' : (F.room === 'beige' ? 'dog_sleep' : 'dog_sit'));
      else name = n.s + (mv ? (Math.floor(t * 4) % 2 ? '_walk' : '_34') : (n.front ? '_front' : '_34'));
      spr(c, name, n.x, GY + 4 + (k === 'dog' && F.bark > 0 ? -Math.abs(Math.sin(t * 12)) * 10 : 0), H * n.h, n.dir < 0);
    }
    if (F.bark > 0) { F.bark -= 0.012; c.globalAlpha = Math.min(1, F.bark); c.font = '700 30px Caveat'; c.fillStyle = '#c0546a'; c.textAlign = 'center'; c.fillText('Тяв-тяв!', N.dog.x, GY - 130); c.globalAlpha = 1; }
  };
  const walkTo = async (k, x) => { N[k].tx = x; while (Math.abs(N[k].x - x) > 2) await sleep(30); N[k].dir = Math.sign(he.x - N[k].x) || -1; };
  const back = (k) => { N[k].front = false; N[k].tx = N[k].home; };
  Object.values(N).forEach(n => n.home = n.x);
  const greet = (k, label, task, prev, fn) => Hot({ x: N[k].home - 45, y: k === 'dog' ? 390 : 190, w: 90, h: k === 'dog' ? 100 : 290, ix: 230, label, task: true, when: () => (!prev || isDone(prev)) && !isDone(task), use: async () => { await fn(); done(task); } });
  F.who = ['dog', 'bro', 'dav', 'mom', 'gma', 'gpa', 'step'];
  $('#fade').classList.remove('on');
  await trainRide('Ростов-на-Дону → Сочи 🚆', ['bg/field1.jpg', 'bg/field2.jpg'], 474, 'Из Ростова — через степь…');
  await trainRide('Ростов-на-Дону → Сочи 🚆', ['bg/rail1.jpg', 'bg/rail2.jpg'], 418, '…и вдоль гор, в Сочи ♡');
  $('#fade').classList.add('on'); alive(run);
  setScene('cabin', { px: 200, he: 'he_city', she: 'she_jacket', sx: 120, spr: { he: 'polat16', she: 'kira16' }, minX: 90, maxX: 260, fx, hot: [
    greet('dog', 'Чарлик!', 'dog', null, async () => {
      F.bark = 1.6; AU.sfx('pop');
      await narr('Первым вас встречает Чарлик. Он уже старенький и немного ворчливый — никуда не бежит, просто гавкает со своего места.');
      F.bark = 1.4;
      await say('he', 'Чарлик, ну ты чего, это же я.', 'happy');
      await say('she', 'Строгий охранник ♡', 'love');
      F.bark = 1; }),
    greet('bro', 'Алишан', 'bro', 'dog', async () => {
      N.bro.front = true;
      await narr('Брат коротко кивает: «Привет».');
      await say('he', 'Привет!', 'happy');
      await say('she', 'Привет, я Кира.', 'happy');
      back('bro'); }),
    greet('dav', 'Давлат', 'dav', 'bro', async () => {
      N.dav.front = true;
      await narr('Давлат тоже здоровается: «Привет!»');
      await say('he', 'Привет, Давлат!', 'happy');
      await say('she', 'Привет! Я Кира.', 'happy');
      back('dav'); }),
    greet('mom', 'Мама Полата', 'mom', 'dav', async () => {
      await walkTo('mom', he.x + 110); N.mom.front = true;
      await narr('Мама с малышом на руках: «Полат! Как же я по тебе соскучилась… Сколько ты у нас не был!»');
      await say('he', 'Мам, я тоже очень скучал ♡', 'love');
      await narr('Мама обнимает Полата одной рукой, крепко-крепко.');
      await say('she', 'Здравствуйте! Я Кира. Очень рада познакомиться ♡', 'love');
      await narr('Мама: «Здравствуй, Кира! Наконец-то мы познакомились».');
      PART.rise(he.x + 60, 230, 2); back('mom'); }),
    greet('gma', 'Бабушка', 'gma', 'mom', async () => {
      await walkTo('gma', he.x + 110); N.gma.front = true;
      await narr('Бабушка всплёскивает руками: «Полат приехал! Мы так соскучились!»');
      await say('he', 'Я тоже скучал, бабуль ♡', 'love');
      await say('she', 'Здравствуйте!', 'happy');
      await narr('Бабушка обнимает и Киру: «Какая красавица! Проходите скорее».');
      back('gma'); }),
    greet('gpa', 'Дедушка', 'gpa', 'gma', async () => {
      await walkTo('gpa', he.x + 110); N.gpa.front = true;
      await narr('Дедушка немногословен: «Привет, внук» — и крепко жмёт Полату руку.');
      await say('she', 'Здравствуйте!', 'happy');
      await narr('Дедушка кивает Кире и улыбается.');
      back('gpa'); }),
    greet('step', 'Игорь', 'step', 'gpa', async () => {
      await walkTo('step', he.x + 110); N.step.front = true;
      await narr('Игорь пожимает Полату руку: «Привет» — и улыбается.');
      back('step'); }),
  ] });
  await fade(false); alive(run);
  await chapterCard('Сочи', 'Глава 16. Семья Полата', 'Знакомство с самыми родными людьми Полата');
  setTasks('Семья Полата', 'в гостях', [['dog', 'Чарлик'], ['bro', 'Алишан'], ['dav', 'Давлат'], ['mom', 'Мама'], ['gma', 'Бабушка'], ['gpa', 'Дедушка'], ['step', 'Игорь'], ['talk', 'Посидеть и поговорить'], ['dogs', 'Познакомиться с Лорой и Боней']]);
  await talk(async () => { await narr('Полат долго не был дома, и все очень по нему скучали. А сегодня он приехал — и не один.'); await say('she', 'Я немного волнуюсь…', 'normal'); await say('he', 'Не волнуйся, всё будет хорошо ♡', 'love'); });
  while (!isDone('step')) { await sleep(200); alive(run); }
  await sleep(800); await fade(true); alive(run);
  // комната мамы — другой дом
  F.room = 'beige'; F.who = ['mom', 'gma', 'gpa'];
  N.mom.x = N.mom.tx = 560; N.gma.x = N.gma.tx = 700; N.gpa.x = N.gpa.tx = 800; ['mom', 'gma', 'gpa'].forEach(k => { N[k].dir = -1; N[k].front = true; });
  setScene('momhome', { px: 360, he: 'he_city', she: 'she_jacket', sx: 280, spr: { he: 'polat16', she: 'kira16' }, minX: 120, maxX: 440, fx, hot: [
    Hot({ x: 500, y: 200, w: 120, h: 280, ix: 440, label: 'Поговорить с мамой', task: true, when: () => !isDone('talk'), use: async () => {
      await narr('Вы сидите в уютной комнате: Кира, Полат и мама. Иногда заходят бабушка с дедушкой.');
      await narr('Мама: «Ну, рассказывайте — как вы? Как дела, как жизнь в Ростове?»');
      await say('he', 'Всё хорошо, мам. Обустроились, у нас всё отлично.', 'happy');
      await narr('Мама: «Кира, а ты куда собираешься поступать?»');
      await say('she', 'В ДГТУ, на клинического психолога.', 'normal');
      await narr('Бабушка заглядывает с чаем: «Главное — выбрать то, что будет по душе».');
      await narr('Разговоры и чай затягиваются до самого вечера.');
      done('talk'); } }),
  ] });
  await fade(false); alive(run);
  while (!isDone('talk')) { await sleep(200); alive(run); }
  // знакомство с собаками
  await fade(true); alive(run);
  const D = { lora: { x: 1000, tx: 1000, h: 120, dir: -1 }, bonya: { x: 1060, tx: 1060, h: 95, dir: -1 } };
  F.pose = null;
  const dfx = (c, t) => {
    if (F.pose) { const ps = Array.isArray(F.pose) ? F.pose : [F.pose]; const xs = ps.length > 1 ? [445, 655] : [560];
      ps.forEach((p, i) => { const im = IMG['spr/' + p + '.png']; if (!im) return; const h = /pet_[567]/.test(p) ? 250 : 215, w = im.width * h / im.height; c.drawImage(im, xs[i] - w / 2, GY + 10 - h, w, h); }); return; }
    for (const [k, d] of Object.entries(D)) {
      const mv = Math.abs(d.tx - d.x) > 2; if (mv) { const s2 = Math.sign(d.tx - d.x); d.x += s2 * 3.2; d.dir = s2; }
      const name = k + (mv ? (Math.floor(t * 6) % 2 ? '_walk' : '_stand') : '_sit');
      spr(c, name, d.x, GY + 6 + (mv ? -Math.abs(Math.sin(t * 9)) * 3 : 0), d.h, d.dir < 0);
    }
  };
  const dogTo = async (k, x) => { D[k].tx = x; while (Math.abs(D[k].x - x) > 2) await sleep(30); };
  const pose = async p => { await fade(true); F.pose = p; he.hidden = !!p; she.on = !p; await fade(false); };
  void 0;
  setScene('barn', { px: 440, he: 'he_city', she: 'she_city', sx: 360, spr: { he: 'polat21', she: 'kira21' }, minX: 300, maxX: 760, fx: dfx, hot: [
    Hot({ x: 820, y: 330, w: 140, h: 160, ix: 560, label: 'Познакомиться с собаками', task: true, when: () => !isDone('dogs'), use: async () => {
      await say('he', 'Пойдём, я тебя кое с кем познакомлю.', 'happy');
      { const r = Math.max(he.x, she.x); dogTo('bonya', Math.min(r + 165, 900)); await dogTo('lora', Math.min(r + 95, 830)); }
      await say('he', 'Вот Лора, а это Боня — шпиц Алишана.', 'happy');
      await pose(['pet_2', 'pet_3']);
      await say('he', 'Привет, Лора! Я так скучал по тебе!', 'love');
      await narr('Лора довольно высовывает язык, пока Полат чешет её за ухом. А Боня — пушистый рыжий комочек — сразу подставляет голову под руку Киры.');
      await pose(['pet_1', 'pet_4']);
      await narr('Кира улыбается.');
      await say('she', 'Лора такая милая и хорошая ♡', 'love');
      await say('she', 'А Боня — как маленькое облачко!', 'happy');
      await pose('pet_7'); PART.rise(560, 240, 3);
      await narr('Вы сидите вдвоём рядом с Лорой и Боней — и им явно нравится такая компания.');
      await pose(null); done('dogs'); } }),
  ] });
  await fade(false); alive(run);
  await allTasks(); alive(run);
  await giveItem('family');
} },

// ---------------- ГЛАВА 17 ----------------
{ num: 'Глава 17', title: 'На море', date: 'лето', async run(run) {
  const SEA = 395; // линия воды на экране
  F = { mode: 'shore', kx: 420, ky: 360, dx: 600, dy: 350, px: 200, splash: [], far: 0, polatIn: false, bob: 0 };
  const swim = (c, name, x, y, h, flip, t, cut = 0.45) => { // голова и плечи над водой
    const im = IMG['spr/' + name + '.png']; if (!im) return; const w = im.width * h / im.height, sy = im.height * cut;
    c.save(); c.translate(x, y + Math.sin(t * 2 + x) * 3); if (flip) c.scale(-1, 1); c.drawImage(im, 0, 0, im.width, sy, -w / 2, -h * cut, w, h * cut); c.restore();
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2; ell(c, x, y + 2, w * 0.45, 5); c.stroke();
  };
  const fx = (c, t) => {
    if (F.mode === 'shore') return;
    // Полат на берегу
    if (!F.polatIn) spr(c, 'polat17_34', 150, 520, 320, false);
    if (F.mode === 'swim' || F.mode === 'far') {
      const k = 1 - F.far * 0.75, im = IMG['spr/ring_sit.png'];
      if (im) { const w = 172 * k, h = im.height * w / im.width; c.drawImage(im, F.kx - w / 2, F.ky - h + Math.sin(t * 1.6) * 4, w, h); }
      if (F.mode === 'swim') swim(c, 'dav17_front', F.dx, F.dy, 300, false, t);
    }
    if (F.mode === 'teach') {
      swim(c, 'kira17_front', 470, 335, 270, false, t, 0.42);
      swim(c, 'polat17s_front', 600, 345 + F.bob, 290, false, t, 0.42);
      F.bob *= 0.95;
    }
    F.splash.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .2; p.a -= .03; c.globalAlpha = Math.max(0, p.a); c.fillStyle = '#e8f6ff'; ell(c, p.x, p.y, 3, 3); c.fill(); }); c.globalAlpha = 1; F.splash = F.splash.filter(p => p.a > 0);
  };
  const splash = (x, y, n = 14) => { for (let i = 0; i < n; i++) F.splash.push({ x, y, vx: (Math.random() - .5) * 6, vy: -2 - Math.random() * 4, a: 1 }); AU.sfx('pop'); };
  setScene('beach', { px: 300, he: 'he_city', she: 'she_city', sx: 420, spr: { he: 'polat17', she: 'kira17' }, minX: 80, maxX: 900, fx, hot: [
    Hot({ x: 380, y: 260, w: 560, h: 120, ix: 520, label: 'Искупаться', task: true, when: () => !isDone('swim'), use: async () => {
      await say('she', 'Вода — просто чудо! Полат, идёшь?', 'happy');
      await say('he', 'Не-не, я тут посижу. Мне и на берегу хорошо.', 'happy');
      await narr('Полат так и не пошёл купаться — устроился на берегу. А Кира с Давлатом сразу полезли в воду.');
      await fade(true); F.mode = 'swim'; he.hidden = true; she.on = false; await fade(false);
      splash(F.kx, F.ky - 20); await sleep(400); splash(F.dx, F.dy - 10);
      await say('she', 'Давлат, плывём до буйков?', 'happy');
      await narr('Давлат: «Не, я не поплыву».');
      await narr('Так что до буйков Кира плавает одна. Солнце, солёная вода — а Полат машет с берега.');
      done('swim'); } }),
    Hot({ x: 80, y: 250, w: 160, h: 270, ix: 260, label: 'Научить Полата плавать', task: true, when: () => isDone('swim') && !isDone('teach'), use: async () => {
      await say('she', 'Полат, ну иди сюда! Я научу тебя плавать!', 'love');
      await say('he', 'Ладно… только недалеко.', 'normal');
      await fade(true); F.mode = 'teach'; F.polatIn = true; await fade(false);
      const steps = [['Ложись на воду, я держу ✋', 'Полат ложится на воду… и тут же встаёт на ноги.'], ['Работай ногами! 🦵', 'Брызг много, а вперёд — почти никак.'], ['Теперь сам — плыви ко мне! 🏊', 'Пара гребков — и Полат снова стоит на дне.']];
      for (const [b, txt] of steps) { await choose([b]); F.bob = 12; splash(600, 330, 18); await narr(txt); }
      await say('he', 'Кажется, это не моё…', 'happy');
      await say('she', 'Ничего, у тебя уже лучше получается! Почти ♡', 'love');
      await narr('У Полата не особо получалось — но старался он честно.');
      await fade(true); F.mode = 'swim'; F.polatIn = false; await fade(false);
      done('teach'); } }),
    Hot({ x: 300, y: 200, w: 640, h: 120, ix: 520, label: 'Заплыть подальше', task: true, when: () => isDone('teach') && !isDone('far'), use: async () => {
      F.mode = 'far'; const x0 = F.kx, y0 = F.ky;
      for (let i = 0; i <= 60; i++) { F.far = i / 60 * 0.8; F.kx = x0 + i * 4; F.ky = y0 - i * 1.6; await sleep(30); }
      await say('she', 'Плывите ко мне! Тут так здорово!', 'happy');
      await say('he', 'Не, мне и здесь хорошо!', 'happy');
      await narr('Давлат: «Не, я не поплыву».');
      await say('she', 'Ну вы чего! Ну хоть кто-нибудь!', 'sad');
      await narr('Желающих так и не нашлось. Кира решила сплавать сама.');
      for (let i = 60; i >= 0; i--) { F.far = i / 60 * 0.8; F.kx = x0 + i * 4; F.ky = y0 - i * 1.6; await sleep(20); }
      await fade(true); F.mode = 'shore'; he.hidden = false; she.on = true; await fade(false);
      done('far'); } }),
  ] });
  she.s = 1.05;
  await fade(false); alive(run);
  await chapterCard('Сочи', 'Глава 17. На море', 'Солнце, галька и самые смешные уроки плавания');
  setTasks('На море', 'Сочи', [['swim', 'Искупаться с Давлатом'], ['teach', 'Научить Полата плавать'], ['far', 'Заплыть подальше']]);
  await talk(async () => { await narr('Утро на берегу: море, галька и солнце. С вами Давлат.'); });
  await allTasks(); alive(run);
  await giveItem('sea');
} },

// ---------------- ГЛАВА 18 ----------------
{ num: 'Глава 18', title: 'Год вместе', date: '6 августа', async run(run) {
  F = { pose: null };
  const fx = (c, t) => {
    if (!F.pose) return;
    const im = IMG['spr/' + F.pose + '.png']; if (!im) return; const h = F.ph || 345, w = im.width * h / im.height;
    c.drawImage(im, (F.px || 480) - w / 2, GY + 6 + (F.dy || 0) - h, w, h);
  };
  const pose = async (p) => { await fade(true); F.pose = p; he.hidden = !!p; she.on = !p; await fade(false); };
  setScene('olymp', { px: 380, he: 'he_city', she: 'she_city', sx: 300, spr: { he: 'polat18', she: 'kira18' }, minX: 100, maxX: 880, fx, hot: [
    Hot({ x: 520, y: 260, w: 400, h: 220, ix: 640, label: 'Прогуляться по парку', task: true, when: () => !isDone('walk'), use: async () => {
      await pose('c18_walk');
      await narr('Вы гуляете по Олимпийскому парку, держась за руки. Флаги, чаша огня и тёплый августовский вечер.');
      await pose('c18_look');
      await say('she', 'Мне до сих пор не верится, что прошёл уже целый год…', 'love');
      await say('she', 'Я в тебя верю! И я верю, что у нас всё будет!', 'love');
      await pose('c18_kiss'); PART.rise(480, 200, 3);
      await narr('Полат целует Киру.');
      await say('he', 'Я тоже в это верю ♡', 'love');
      await pose(null); done('walk'); } }),
  ] });
  she.s = 1.05;
  await fade(false); alive(run);
  await chapterCard('6 августа 2026', 'Глава 18. Год вместе', 'Годовщина в Олимпийском парке Адлера');
  setTasks('Год вместе', '6 августа', [['walk', 'Гулять по Олимпийскому парку'], ['dinner', 'Поужинать в ресторане'], ['sea', 'Прогулка у моря']]);
  await talk(async () => { await narr('6 августа. Ровно год вместе. Из Сочи вы на пару часов приезжаете в Олимпийский парк в Адлере.'); });
  while (!isDone('walk')) { await sleep(200); alive(run); }
  await fade(true); alive(run); $('#fade').classList.remove('on');
  await blackCard('Потом — ужин в ресторане.<br>Только вы вдвоём и целый год за плечами ♡');
  $('#fade').classList.add('on');
  F.pose = 'c18_look'; F.px = 740; F.dy = 60; F.ph = 0;
  setScene('quay', { noPlayer: true, fx }); void 0;
  done('dinner');
  await fade(false); alive(run);
  await talk(async () => {
    await narr('После ужина вы идёте к морю. Солнце медленно садится в воду, волны шуршат о камни.');
  });
  await fade(true); F.pose = 'sit18_a'; F.px = 640; F.dy = 40; F.ph = 230; await fade(false);
  await talk(async () => {
    await narr('Вы садитесь на камни у самой воды.');
    F.pose = 'sit18_b';
    await say('he', 'Знаешь… Как же хорошо, что я нашёл тебя тем летом.', 'love');
    await say('she', 'Очень хорошо. Я каждый день об этом думаю ♡', 'love');
    await say('he', 'Я люблю тебя.', 'love');
    await say('she', 'И я тебя люблю ♡', 'love');
    PART.rise(640, 260, 3);
    await narr('Вы ещё немного сидите у самой воды и молчите — так спокойно и хорошо.');
  });
  done('sea'); void 0;
  await allTasks(); alive(run);
  await narr('А потом вы едете обратно, к родителям Полата.');
  await giveItem('shell');
} },

// ---------------- ГЛАВА 19 ----------------
{ num: 'Глава 19', title: 'Роза Хутор', date: 'август 2026', async run(run) {
  F = { pose: null, px: 480, ph: 345, fr: 0, ride: 0 };
  const fx = (c, t) => {
    if (!F.pose) return;
    let name = F.pose;
    if (F.pose === 'rodel') name = 'rodel_' + (1 + Math.floor(t * 3) % 5);
    const im = IMG['spr/' + name + '.png']; if (!im) return; const h = F.ph, w = im.width * h / im.height;
    let x = F.px, y = GY + 6;
    if (F.pose === 'rodel') { x = 220 + ((t * 120) % 620); y = 400 + (x - 220) * 0.05 + Math.sin(t * 6) * 4; }
    if (F.sway) { y = 420; c.save(); c.translate(x, y - h); c.rotate(Math.sin(t * 1.3) * 0.03); c.drawImage(im, -w / 2, 0, w, h); c.restore(); return; }
    c.drawImage(im, x - w / 2, y - h, w, h);
  };
  const pose = async (p, o = {}) => { await fade(true); F.pose = p; F.ph = o.h || 345; F.px = o.x || 480; F.sway = !!o.sway; he.hidden = !!p; she.on = !p; await fade(false); };
  const sp = { he: 'polat19', she: 'kira19' };
  $('#fade').classList.remove('on');
  await trainRide('Сочи → Роза Хутор 🚆', ['bg/rail1.jpg', 'bg/rail2.jpg'], 418, 'Вдвоём — в горы, в Роза Хутор');
  $('#fade').classList.add('on'); alive(run);
  setScene('rozaquay', { px: 300, he: 'he_city', she: 'she_city', sx: 220, spr: sp, minX: 100, maxX: 880, fx, hot: [
    Hot({ x: 760, y: 260, w: 200, h: 220, ix: 760, label: 'К канатной дороге', task: true, when: () => !isDone('road'), use: async () => {
      await narr('Вы идёте вдоль горной реки к канатной дороге. Вокруг — горы и вечернее солнце.');
      await say('she', 'Тут как в сказке!', 'happy');
      done('road'); } }),
  ] });
  await fade(false); alive(run);
  await chapterCard('Август 2026', 'Глава 19. Роза Хутор', 'Один день в горах');
  setTasks('Роза Хутор', 'один день в горах', [['road', 'Дойти до канатной дороги'], ['up', 'Подняться на гору'], ['rodel', 'Покататься на родельбане'], ['gond', 'Кататься на канатке'], ['top', 'Вершина 2320 м']]);
  await talk(async () => { await narr('Из Сочи вы на один день приезжаете в Роза Хутор.'); });
  while (!isDone('road')) { await sleep(200); alive(run); }
  // подъём
  await fade(true); setScene('gondola', { noPlayer: true, fx }); void 0; F.pose = 'gond_1'; F.ph = 330; F.px = 480; F.sway = true; await fade(false);
  await talk(async () => {
    await narr('Канатка медленно поднимает вас над лесом. Внизу — верхушки деревьев, впереди — облака.');
    F.pose = 'gond_2'; await say('she', 'Не страшно?', 'love');
    await say('he', 'Когда ты рядом — нет.', 'love');
  });
  done('up'); void 0;
  await fade(true); F.sway = false; setScene('rodel', { px: 300, he: 'he_city', she: 'she_city', sx: 220, spr: sp, minX: 100, maxX: 700, fx, hot: [
    Hot({ x: 500, y: 300, w: 420, h: 200, ix: 520, label: 'Родельбан!', task: true, when: () => !isDone('rodel'), use: async () => {
      await say('she', 'Это же почти американские горки! Поехали?', 'happy');
      await say('he', 'Поехали!', 'happy');
      await pose('rodel', { h: 230 });
      await narr('Вжу-у-ух! Сани несутся по рельсам вниз по склону, а Кира смеётся на каждом повороте.');
      await pose(null); done('rodel'); } }),
  ] }); F.pose = null; await fade(false);
  while (!isDone('rodel')) { await sleep(200); alive(run); }
  await fade(true); setScene('gondola', { noPlayer: true, fx }); void 0; F.pose = 'gond_3'; F.ph = 330; F.px = 480; F.sway = true; await fade(false);
  await talk(async () => {
    await narr('А потом вы катаетесь на канатке ещё и ещё — выше и выше.');
    F.pose = 'gond_4'; await say('he', 'Едем на самый верх?', 'happy');
    await say('she', 'Конечно!', 'happy');
  });
  done('gond'); void 0;
  await fade(true); F.sway = false; F.pose = 'kiss19_1'; F.ph = 380; F.px = 480; setScene('summit', { noPlayer: true, fx }); void 0; await fade(false);
  await talk(async () => {
    await narr('Вершина — 2320 метров над уровнем моря. Облака под ногами, солнце сквозь них.');
    await say('she', 'Мы выше облаков…', 'love');
    for (let i = 2; i <= 6; i++) { F.pose = 'kiss19_' + i; await sleep(600); }
    PART.rise(480, 200, 3);
    await say('he', 'Самый красивый вид — рядом со мной ♡', 'love');
  });
  await cardView('ph/roza_pola.jpg', 'Роза Пик, 2320 метров. Наше фото на вершине ♡');
  done('top'); void 0;
  await allTasks(); alive(run);
  await narr('Вечером вы возвращаетесь в Сочи — уставшие и очень счастливые.');
  await giveItem('roza');
  await fade(true); $('#fade').classList.remove('on');
  await blackCard('Так прошли несколько дней в Сочи у родителей Полата.<br>Но пришло время возвращаться домой, в Ростов.');
  await trainRide('Сочи → Ростов-на-Дону 🚆', ['bg/rail1.jpg', 'bg/rail2.jpg'], 418, 'Домой — сначала вдоль гор…', true);
  await trainRide('Сочи → Ростов-на-Дону 🚆', ['bg/field1.jpg', 'bg/field2.jpg'], 474, '…а потом через степь, в Ростов ♡', true);
  $('#fade').classList.add('on'); setScene('living', { noPlayer: true }); await fade(false);
} },

// ---------------- ФИНАЛ ----------------
{ num: 'Финал', title: 'Продолжение следует…', date: 'сегодня', async run(run) {
  F = { pose: null };
  setScene('finale', { px: 160, he: 'he_dark', she: 'she_summer', sx: 700, sdir: -1, spr: { he: 'polat24', she: 'kira24' }, follow: false, minX: 100, maxX: 860, hot: [
    Hot({ x: 650, y: 330, w: 110, h: 160, ix: 610, label: 'К ней', task: true, when: () => !isDone('meet'), use: async () => {
      face(she, he.x);
      await say('she', 'Ты дошёл! Я ждала тебя здесь.', 'happy');
      await say('she', 'Это место ещё никто не исследовал. Это — наше будущее.', 'love');
      await fade(true); F.pose = 'fin_1'; he.hidden = true; she.on = false; await fade(false);
      await say('she', 'У меня для тебя кое-что есть…', 'blush');
      await letterView();
      for (const p of ['fin_2', 'fin_3']) { F.pose = p; await sleep(900); }
      for (let k = 0; k < 6; k++) { PART.burst(200 + k * 140, 200, 18, k % 2 ? 'heart' : 'confetti'); AU.sfx('pop'); await sleep(180); }
      F.pose = 'fin_4'; AU.sfx('item'); await sleep(900); done('meet'); } }),
  ], fx: (c, t) => {
    if (!F.pose) return; const im = IMG['spr/' + F.pose + '.png']; if (!im) return;
    const h = 380, w = im.width * h / im.height; c.drawImage(im, 600 - w / 2, GY + 8 - h, w, h);
  } });
  await fade(false); alive(run);
  await chapterCard('Сегодня', 'Финал. Продолжение следует…', 'Все дороги этой истории ведут сюда');
  setTasks('Продолжение следует…', 'сегодня', [['meet', 'Дойти до неё']]);
  await talk(async () => { await narr('Новая, ещё не исследованная локация. Впереди — она.'); });
  await allTasks(); alive(run);
  await giveItem('gift');
  await new Promise(res => { const d = openPanel(`<div style="text-align:center;padding:.6em 1.4em"><div class="hand" style="font-size:3em;font-weight:700">Продолжение следует…</div><p class="hand" style="font-size:1.4em">Поздравляю тебя с днём рождения, мой любимый Полатикус! Люблю тебя до Луны и обратно! ❤️</p><div class="row" style="justify-content:center;margin-top:.6em"><button class="btn" data-r="a">🖼️ Альбом воспоминаний</button><button class="btn main" data-r="m">В меню</button></div></div>`, 'paper panel'); d.querySelector('[data-r=a]').onclick = () => { AU.sfx('tap'); openAlbum(() => { closePanel(); res(); }); }; d.querySelector('[data-r=m]').onclick = () => { AU.sfx('tap'); closePanel(); res(); }; });
  showMenu();
} },
];

// ---------- старт ----------
showMenu();
fade(false);

// заранее подгружаем фото воспоминаний, чтобы карточка сразу показывала картинку
const MEM_PRELOAD = MEMORIES.filter(m => m.img).map(m => { const i = new Image(); i.src = m.img; return i; });
