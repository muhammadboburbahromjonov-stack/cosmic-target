/* ===========================================================
   UZ / RU — saytni ikki tilda ko'rsatish
   - Til: ?lang=ru / ?lang=uz havolasi > avval tanlangan til > o'zbekcha
   - Sahifadagi o'zbekcha matnlar shu lug'at bo'yicha ruschaga almashtiriladi
   - Keyin paydo bo'ladigan matnlar (namuna, almashinuvchi so'z) ham avtomatik tarjima qilinadi
   =========================================================== */
(function () {
  var params = new URLSearchParams(location.search);
  var q = (params.get('lang') || '').toLowerCase();
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var LANG = (q === 'ru' || q === 'uz') ? q : (saved === 'ru' ? 'ru' : 'uz');
  try { if (q === 'ru' || q === 'uz') localStorage.setItem('lang', q); } catch (e) {}
  window.LANG = LANG;
  document.documentElement.setAttribute('data-lang', LANG);

  // Til tugmasi: tanlangan tilni eslab, sahifani shu tilda qayta ochadi
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-setlang]');
    if (!a) return;
    e.preventDefault();
    var l = a.getAttribute('data-setlang');
    try { localStorage.setItem('lang', l); } catch (err) {}
    var u = new URL(location.href);
    u.searchParams.set('lang', l);
    location.href = u.pathname + u.search + u.hash;
  });
  function markSwitch() {
    document.querySelectorAll('[data-setlang]').forEach(function (a) {
      a.classList.toggle('on', a.getAttribute('data-setlang') === LANG);
      a.setAttribute('aria-current', a.getAttribute('data-setlang') === LANG ? 'true' : 'false');
    });
  }

  if (LANG !== 'ru') { document.addEventListener('DOMContentLoaded', markSwitch); return; }

  // Tarjima tugaguncha o'zbekcha matn "miltillab" ko'rinmasligi uchun
  var hideStyle = document.createElement('style');
  hideStyle.textContent = 'html[data-lang="ru"].i18n-wait body{visibility:hidden}';
  document.head.appendChild(hideStyle);
  document.documentElement.classList.add('i18n-wait');
  setTimeout(function () { document.documentElement.classList.remove('i18n-wait'); }, 1500);
  document.documentElement.lang = 'ru';

  var D = {
    // ---------- Umumiy / menyu ----------
    "Asosiy navigatsiya": "Основная навигация",
    "MB Web — bosh sahifa": "MB Web — главная",
    "Yangi buyurtmalar qabul qilinmoqda": "Принимаю новые заказы",
    // Hero: almashinuvchi so'z (ruschada "для вашего ...")
    "Do'koningiz": "вашего магазина",
    "Klinikangiz": "вашей клиники",
    "O'quv markazingiz": "вашего учебного центра",
    "Saloningiz": "вашего салона",
    "Kafengiz": "вашего кафе",
    "Biznesingiz": "вашего бизнеса",
    "Mijoz narxni saytda ko'radi va sizga darhol yozadi.": "Клиент видит цены на сайте и сразу пишет вам.",
    "3–4 kunda tayyor": "Готов за 3–4 дня",
    "Oldindan": "Предоплата",
    "0 so'm": "0 сум",
    "— to'lov sayt tayyor bo'lganda": "— оплата, когда сайт готов",
    "Dizayn yoqmaguncha o'zgartiraman": "Меняю дизайн, пока не понравится",
    "Narxini bilish — Telegram": "Узнать цену — Telegram",
    "👀 Saytingiz qanday bo'lishini ko'ring": "👀 Посмотрите, каким будет ваш сайт",
    "Yozish bepul · Hech qanday majburiyat yo'q": "Написать бесплатно · Без обязательств",
    "Sayt tayyor": "Сайт готов",
    "3–4 kunda": "за 3–4 дня",
    "Yangi ariza": "Новая заявка",
    "saytingizdan": "с вашего сайта",
    "Men yasagan saytlar telefonda": "Мои сайты на телефоне",
    "Sanatoriya sayti": "Сайт санатория",
    "Moto salon sayti": "Сайт мотосалона",
    "Dorisoat sayti": "Сайт Dorisoat",
    "Targetolog sayti": "Сайт таргетолога",
    "Sanatoriya": "Санаторий",
    "Moto salon": "Мотосалон",
    "Dorisoat ilovasi": "Приложение Dorisoat",
    "Targetolog": "Таргетолог",

    // ---------- Demo ----------
    "Sinab ko'ring": "Попробуйте",
    "Saytingiz qanday bo'lishini": "Посмотрите, каким будет ваш сайт,",
    "hoziroq ko'ring": "прямо сейчас",
    "Sohangizni tanlang — namunasi darhol chiqadi.": "Выберите сферу — пример появится сразу.",
    "Biznesingiz nima?": "Чем вы занимаетесь?",
    "Masalan: kiyim do'koni, stomatologiya...": "Например: магазин одежды, стоматология...",
    "Tayyor misollar": "Готовые примеры",
    "Do'kon": "Магазин", "Klinika": "Клиника", "O'quv markazi": "Учебный центр", "Salon": "Салон",
    "Kafe": "Кафе", "Avto": "Авто", "Ta'mir": "Ремонт", "Mehmonxona": "Гостиница", "Fitnes": "Фитнес",
    "Uy-joy": "Недвижимость", "Xizmat": "Услуги", "Ishlab ch.": "Производство", "Ishlab chiqarish": "Производство",
    "Menga shunaqa sayt kerak": "Мне нужен такой сайт",
    "Bu — taxminiy namuna. Haqiqiy sayt biznesingizga moslab, noldan yasaladi.": "Это примерный образец. Настоящий сайт делается с нуля под ваш бизнес.",
    "Sohangizni aniq topa olmadim — umumiy xizmat sayti ko'rsatildi. Masalan: \"kiyim do'koni\" deb yozing": "Не удалось точно определить сферу — показан общий сайт услуг. Напишите, например: «магазин одежды»",
    "Soha: Onlayn do'kon — shu sohaga mos dizayn": "Сфера: интернет-магазин — дизайн под вашу сферу",
    "Soha: Klinika — shu sohaga mos dizayn": "Сфера: клиника — дизайн под вашу сферу",
    "Soha: O'quv markaz — shu sohaga mos dizayn": "Сфера: учебный центр — дизайн под вашу сферу",
    "Soha: Go'zallik saloni — shu sohaga mos dizayn": "Сфера: салон красоты — дизайн под вашу сферу",
    "Soha: Kafe / restoran — shu sohaga mos dizayn": "Сфера: кафе / ресторан — дизайн под вашу сферу",
    "Soha: Avtosalon — shu sohaga mos dizayn": "Сфера: автосалон — дизайн под вашу сферу",
    "Soha: Qurilish / ta'mir — shu sohaga mos dizayn": "Сфера: строительство / ремонт — дизайн под вашу сферу",
    "Soha: Mehmonxona — shu sohaga mos dizayn": "Сфера: гостиница — дизайн под вашу сферу",
    "Soha: Fitnes zal — shu sohaga mos dizayn": "Сфера: фитнес-зал — дизайн под вашу сферу",
    "Soha: Ko'chmas mulk — shu sohaga mos dizayn": "Сфера: недвижимость — дизайн под вашу сферу",
    "Soha: Xizmat / kompaniya — shu sohaga mos dizayn": "Сфера: услуги / компания — дизайн под вашу сферу",
    "Soha: Ishlab chiqarish / optom — shu sohaga mos dizayn": "Сфера: производство / опт — дизайн под вашу сферу",
    // Tugmalar bosilganda kiritiladigan nomlar va standart nomlar
    "Kiyim do'koni": "Магазин одежды", "Stomatologiya": "Стоматология", "Go'zallik saloni": "Салон красоты",
    "Avtosalon": "Автосалон", "Ta'mirlash xizmati": "Ремонт квартир", "Dam olish maskani": "База отдыха",
    "Sport zal": "Спортзал", "Uy-joy agentligi": "Агентство недвижимости", "Yuridik firma": "Юридическая фирма",
    "Sizning do'koningiz": "Ваш магазин", "Sizning klinikangiz": "Ваша клиника", "Sizning o'quv markazingiz": "Ваш учебный центр",
    "Sizning saloningiz": "Ваш салон", "Sizning kafengiz": "Ваше кафе", "Sizning avtosaloningiz": "Ваш автосалон",
    "Sizning ta'mirlash kompaniyangiz": "Ваша ремонтная компания", "Sizning mehmonxonangiz": "Ваша гостиница",
    "Sizning sport zalingiz": "Ваш спортзал", "Sizning agentligingiz": "Ваше агентство", "Sizning kompaniyangiz": "Ваша компания",
    "Sizning korxonangiz": "Ваше предприятие",
    // Namuna: do'kon
    "🔍 Mahsulot qidirish...": "🔍 Поиск товаров...", "YANGI KOLLEKSIYA": "НОВАЯ КОЛЛЕКЦИЯ", "Qishki": "Зимние", "chegirmalar": "скидки",
    "Xarid qilish →": "Купить →", "Hammasi": "Все", "Ayollar": "Женщинам", "Erkaklar": "Мужчинам", "Bolalar": "Детям",
    "Palto": "Пальто", "Savatga": "В корзину", "Krossovka": "Кроссовки", "Sumka": "Сумка", "Ko'ylak": "Платье",
    "🚚 Yetkazib berish": "🚚 Доставка", "↩ Qaytarish 14 kun": "↩ Возврат 14 дней", "✈ Telegram orqali yozish": "✈ Написать в Telegram",
    // Namuna: klinika
    "✓ Litsenziyalangan": "✓ Есть лицензия", "Sog'lig'ingiz — tajribali shifokorlar qo'lida": "Ваше здоровье — в руках опытных врачей",
    "Onlayn yoziling — navbatsiz qabul": "Запишитесь онлайн — приём без очереди", "Qabulga yozilish": "Запись на приём",
    "🦷 Stomatolog": "🦷 Стоматолог", "Du 2": "Пн 2", "Se 3": "Вт 3", "Cho 4": "Ср 4", "Pa 5": "Чт 5", "Yozilish": "Записаться",
    "Shifokorlar": "Врачи", "Dr. Aliyev": "Др. Алиев", "Stomatolog · 12 yil": "Стоматолог · 12 лет", "Dr. Karimova": "Др. Каримова",
    "Terapevt · 9 yil": "Терапевт · 9 лет", "Konsultatsiya": "Консультация", "Tish tozalash": "Чистка зубов", "Plomba": "Пломба", "Narxlar": "Цены",
    // Namuna: o'quv markaz
    "🔥 Yangi guruhlar ochildi": "🔥 Набор в новые группы", "Farzandingiz uchun": "Обучение для вашего ребёнка", "natijali": "с результатом", "ta'lim": "",
    "o'quvchi": "учеников", "natija": "результат", "yil": "лет", "Bepul sinov darsiga yozilish": "Записаться на бесплатный пробный урок",
    "Kurslar": "Курсы", "Ingliz tili · IELTS": "Английский · IELTS", "⏱ 6 oy · haftada 3 kun": "⏱ 6 мес · 3 раза в неделю",
    "Dasturlash": "Программирование", "⏱ 8 oy · haftada 3 kun": "⏱ 8 мес · 3 раза в неделю", "Matematika": "Математика",
    "⏱ 4 oy · haftada 3 kun": "⏱ 4 мес · 3 раза в неделю", "/oy": "/мес", "Ustozlarimiz": "Наши преподаватели", "IELTS 8.0 · 5+ yil tajriba": "IELTS 8.0 · опыт 5+ лет",
    // Namuna: salon
    "Go'zalligingiz —": "Ваша красота —", "bizning san'atimiz": "наше искусство", "Onlayn yozilish": "Онлайн-запись", "Xizmatlar": "Услуги",
    "Soch turmagi": "Укладка", "60 daq": "60 мин", "Manikyur + gel": "Маникюр + гель", "90 daq": "90 мин", "Kelin makiyaji": "Свадебный макияж",
    "120 daq": "120 мин", "Ustalar": "Мастера", "Madina": "Мадина", "Sevara": "Севара", "Nilufar": "Нилуфар", "Bugun bo'sh:": "Свободно сегодня:",
    // Namuna: kafe
    "🛵 Yetkazib berish": "🛵 Доставка", "30–40 daq": "30–40 мин", "2-pitsa −50%": "2-я пицца −50%", "Faqat bugun": "Только сегодня",
    "🔥 Xit": "🔥 Хит", "Lavash": "Лаваш", "Burger": "Бургер", "Ichimlik": "Напитки", "Lavash klassik": "Лаваш классический",
    "Mol go'shti, sabzavot, sous": "Говядина, овощи, соус", "Cheeseburger": "Чизбургер", "Ikki qavat pishloq": "Двойной сыр",
    "Pitsa Pepperoni": "Пицца Пепперони", "30 sm, pishloq": "30 см, сыр", "Limonad": "Лимонад", "0.5 l": "0,5 л",
    "🛍 3 ta · 146 000 so'm": "🛍 3 шт · 146 000 сум", "Buyurtma →": "Заказать →",
    // Namuna: avto
    "2026 · YANGI": "2026 · НОВЫЙ", "Orzuingizdagi": "Машина мечты", "mashina — bugun": "— уже сегодня", "Katalog": "Каталог",
    "Test-drayv": "Тест-драйв", "Narx ▾": "Цена ▾", "Yil ▾": "Год ▾", "Turi ▾": "Тип ▾", "Avtomat": "Автомат", "Mototsikl 650": "Мотоцикл 650",
    "✓ Kredit / muddatli": "✓ Кредит / рассрочка", "✓ Trade-in": "✓ Трейд-ин", "✓ Kafolat": "✓ Гарантия",
    // Namuna: ta'mir
    "Uyingizni": "Ремонт квартиры", "kalit topshirish": "под ключ", "darajasida ta'mirlaymiz": "— быстро и качественно",
    "✓ Shartnoma · ✓ 2 yil kafolat": "✓ Договор · ✓ Гарантия 2 года", "Narxni hisoblang": "Рассчитайте стоимость", "Maydon": "Площадь",
    "Kosmetik": "Косметический", "Kapital": "Капитальный", "Dizayner": "Дизайнерский", "Ishlarimiz: oldin / keyin": "Наши работы: до / после",
    "Oldin": "До", "Keyin": "После", "1 O'lchov": "1 Замер", "2 Smeta": "2 Смета", "3 Ish": "3 Работа", "4 Topshirish": "4 Сдача",
    // Namuna: mehmonxona
    "Shahar shovqinidan": "Отдых вдали", "uzoqda dam oling": "от городского шума", "★★★★★ · 4.9 (320 sharh)": "★★★★★ · 4.9 (320 отзывов)",
    "Kirish": "Заезд", "12 dek": "12 дек", "Chiqish": "Выезд", "15 dek": "15 дек", "Mehmon": "Гости", "Tekshirish": "Проверить",
    "Xonalar": "Номера", "Standart": "Стандарт", "25 m² · 2 kishi": "25 м² · 2 гостя", "/kecha": "/ночь", "Lyuks": "Люкс",
    "40 m² · nonushta": "40 м² · завтрак", "🏊 Hovuz": "🏊 Бассейн", "🍳 Nonushta": "🍳 Завтрак", "🅿 Parking": "🅿 Парковка",
    // Namuna: fitnes
    "KUCHLI": "БУДЬ", "BO'L.": "СИЛЬНЕЕ.", "Birinchi mashg'ulot — tanishuv": "Первая тренировка — знакомство", "Abonement olish": "Купить абонемент",
    "Abonementlar": "Абонементы", "1 oy": "1 мес", "Ommabop": "Популярный", "3 oy": "3 мес", "12 oy": "12 мес", "Bugungi jadval": "Расписание на сегодня",
    "Boks": "Бокс", "Yoga": "Йога", "Jasur": "Жасур", "Akmal": "Акмаль", "Dilnoza": "Дилноза",
    // Namuna: uy-joy
    "Uy qidirish": "Поиск жилья", "Sotish": "Продажа", "Ijara": "Аренда", "Tuman ▾": "Район ▾", "Xona ▾": "Комнат ▾",
    "3 xonali, Yunusobod": "3-комн., Юнусабад", "78 m² · 5/9 qavat": "78 м² · 5/9 этаж", "Hovli, Qibray": "Дом, Кибрай",
    "6 sotix · 4 xona": "6 соток · 4 комнаты", "2 xonali, yangi uy": "2-комн., новостройка", "54 m² · ipoteka": "54 м² · ипотека",
    "🏦 Ipoteka kalkulyatori · oyiga ≈ 4,2 mln": "🏦 Ипотечный калькулятор · ≈ 4,2 млн/мес",
    // Namuna: xizmat
    "10 YILLIK TAJRIBA": "10 ЛЕТ ОПЫТА", "Muammongizni": "Решим", "biz hal qilamiz": "вашу проблему", "Bepul konsultatsiya": "Бесплатная консультация",
    "mijoz": "клиентов", "aloqa": "на связи", "Hujjatlar tayyorlash": "Подготовка документов", "Maslahat va himoya": "Консультации и защита",
    "Hisobot va soliq": "Отчётность и налоги", "\"Tez, aniq va ishonchli. Rahmat!\"": "«Быстро, чётко и надёжно. Спасибо!»", "— Mijozimiz fikri": "— Отзыв клиента",
    // Namuna: ishlab chiqarish
    "ISHLAB CHIQARUVCHIDAN": "ОТ ПРОИЗВОДИТЕЛЯ", "Ulgurji narxlarda": "Оптовые цены", "to'g'ridan-to'g'ri": "напрямую от завода",
    "Narxlar ro'yxatini olish": "Получить прайс-лист", "✓ Sertifikat": "✓ Сертификат", "✓ O'z ishlab chiqarish": "✓ Своё производство",
    "✓ Eksport": "✓ Экспорт", "Mahsulotlar": "Продукция", "Mahsulot A": "Товар A", "Mahsulot B": "Товар B", "Mahsulot C": "Товар C",
    "Mahsulot D": "Товар D", "500 kg dan": "от 500 кг", "1000 dona dan": "от 1000 шт", "200 quti dan": "от 200 коробок",
    "buyurtma asosida": "под заказ", "Ulgurji so'rov": "Оптовый запрос", "Mahsulot · Hajm · Telefon": "Товар · Объём · Телефон", "Yuborish": "Отправить",

    // ---------- Ishlarim ----------
    "Men yasagan saytlar": "Мои сайты",
    "Hammasi ishlab turibdi — bosib tekshiring": "Все работают — нажмите и проверьте",
    "Ishlayapti": "Работает",
    "Bemor xizmatni o'zi tanlab yoziladi": "Пациент сам выбирает услугу и записывается",
    "Katalog + bitta bosishda Telegram": "Каталог + Telegram в одно касание",
    "Ilovani yuklab olishga undaydi": "Мотивирует скачать приложение",
    "Bepul audit orqali arizalar": "Заявки через бесплатный аудит",
    "Sanatoriya saytini ochish": "Открыть сайт санатория", "Sanatoriya uchun yasalgan sayt": "Сайт для санатория",
    "Moto salon saytini ochish": "Открыть сайт мотосалона", "Moto salon uchun yasalgan sayt": "Сайт для мотосалона",
    "Dorisoat saytini ochish": "Открыть сайт Dorisoat", "Dorisoat ilovasi uchun yasalgan sayt": "Сайт для приложения Dorisoat",
    "Targetolog saytini ochish": "Открыть сайт таргетолога", "Targetolog uchun yasalgan sayt": "Сайт для таргетолога",
    "Menga ham shunday sayt kerak": "Мне тоже нужен такой сайт",

    // ---------- 3 qadam / men haqimda / yakun ----------
    "Atigi 3 qadam": "Всего 3 шага",
    "Telegram'da yozasiz": "Пишете в Telegram",
    "Narx va muddatni o'sha kuni aytaman.": "Цену и срок скажу в тот же день.",
    "3–4 kunda sayt tayyor": "Сайт готов за 3–4 дня",
    "Yoqmagan joyini o'zgartiraman.": "Что не понравится — исправлю.",
    "Yoqsa — to'laysiz": "Понравилось — оплачиваете",
    "Oldindan 0 so'm. Domen va 1 oy yordam — sovg'a.": "Без предоплаты. Домен и 1 месяц поддержки — в подарок.",
    "1-qadam: Telegram'da yozish": "Шаг 1: написать в Telegram",
    "Men — Muhammadbobur": "Я — Мухаммадбобур",
    "Dasturchi · targetolog · AI mutaxassis": "Разработчик · таргетолог · AI-специалист",
    "Saytni noldan o'zim yozaman. Siz faqat ko'rib tasdiqlaysiz — texnik ishlar menda.": "Пишу сайт с нуля сам. Вы только смотрите и утверждаете — всё техническое на мне.",
    "MB Web logotipi": "Логотип MB Web",
    "Keyingisi —": "Следующий —",
    "sizning saytingiz": "ваш сайт",
    "Narx va muddatni bugunoq bilasiz.": "Цену и срок узнаете уже сегодня.",
    "Telegram'da yozish — @pila2837": "Написать в Telegram — @pila2837",
    "MB Web · Muhammadbobur · Sayt va Instagram reklama": "MB Web · Muhammadbobur · Сайты и реклама в Instagram",
    "© 2026 ·": "© 2026 ·",

    // ---------- Narxlar sahifasi ----------
    "· sayt yasash xizmati": "· разработка сайтов",
    "Biznesingizga": "Продающий",
    "sotadigan": "сайт",
    "sayt — 3 kundan 1 haftagacha": "для вашего бизнеса — от 3 дней до недели",
    "Salom! Quyida men yasagan va hozir ishlayotgan saytlar, narx va muddatlari bilan. Har birini ochib, telefoningizda sinab ko'ring, so'ng qaysi daraja sizga mosligini Telegram'da yozing.": "Здравствуйте! Ниже — мои работающие сайты с ценами и сроками. Откройте любой, проверьте на телефоне и напишите в Telegram, какой уровень вам подходит.",
    "Oddiy —": "Простой —", "3–4 kun": "3–4 дня", ", o'rta —": ", средний —", "1 hafta": "1 неделя",
    "To'lov —": "Оплата —", "sayt tayyor bo'lganda": "когда сайт готов", "Dizayn yoqmaguncha o'zgartiramiz": "Меняем дизайн, пока не понравится",
    "Domen + 1 oy yordam": "Домен + 1 месяц поддержки", "sovg'a": "в подарок", "O'zbekistonning istalgan joyiga": "По всему Узбекистану",
    "Oddiy": "Простой", "1 sahifa · landing": "1 страница · лендинг", "saytning hajmiga qarab · Muddat:": "в зависимости от объёма · Срок:",
    "Bitta xizmat yoki mahsulot uchun. Mijoz kiradi, taklifni ko'radi va bir bosishda yozadi.": "Для одной услуги или товара. Клиент заходит, видит предложение и пишет в одно касание.",
    "Shu daraja menga mos ↗": "Мне подходит этот уровень ↗",
    "Dorisoat — dori eslatma ilovasi": "Dorisoat — приложение-напоминание о лекарствах",
    "Ilovani yuklab olishga undaydigan landing, telefon uchun birinchi navbatda.": "Лендинг, который мотивирует скачать приложение. Сделан в первую очередь для телефона.",
    "Yuklab olish tugmalari": "Кнопки скачивания", "Savol-javob": "Вопросы и ответы", "Saytni ochish ↗": "Открыть сайт ↗",
    "O'rta": "Средний", "5–10 sahifa · xizmatlar": "5–10 страниц · услуги", "1 hafta ichida": "в течение недели",
    "Xizmatlar yoki mahsulotlar ko'p bo'lsa. Mijoz narxni o'zi ko'radi, tanlaydi va buyurtma beradi, \"narxi qancha?\" deb yozib o'tirmaydi.": "Если услуг или товаров много. Клиент сам видит цену, выбирает и заказывает — без вопросов «сколько стоит?».",
    "Buloglibog — sanatoriya": "Buloglibog — санаторий",
    "14 dan ortiq davolash yo'nalishi, narxlar va shifokorlar bitta saytda. Bemor xizmatni o'zi tanlab yoziladi.": "Более 14 направлений лечения, цены и врачи на одном сайте. Пациент сам выбирает услугу и записывается.",
    "~10 sahifa": "~10 страниц", "Galereya va sharhlar": "Галерея и отзывы", "Onlayn ariza": "Онлайн-заявка", "Xarita": "Карта",
    "Katta": "Большой", "10+ sahifa · tizim": "10+ страниц · система", "Muddat:": "Срок:", "loyihaga qarab": "зависит от проекта",
    "Ko'p bo'limli sayt, katalog yoki interaktiv tizim kerak bo'lsa: mahsulotlar, kalkulyatorlar, arizalar va buyurtmalar bitta joyda.": "Если нужен многостраничный сайт, каталог или интерактивная система: товары, калькуляторы, заявки и заказы в одном месте.",
    "Muhammadbobur Web — xizmat sayti": "Muhammadbobur Web — сайт услуг",
    "Ko'p bo'limli sayt: mijoz o'z sohasini tanlaydi va saytining namunasini darhol ko'radi.": "Многостраничный сайт: клиент выбирает свою сферу и сразу видит пример своего сайта.",
    "Interaktiv namuna": "Интерактивный пример", "12 ta soha": "12 сфер", "Portfolio": "Портфолио", "Telegram'ga ariza": "Заявки в Telegram",
    "Moto salon — mototsikl katalogi": "Мотосалон — каталог мотоциклов",
    "Har bir model narxi va xususiyatlari bilan. Tanlagan mijoz bir bosishda Telegram'ga yozadi.": "Каждая модель с ценой и характеристиками. Клиент выбирает и пишет в Telegram в одно касание.",
    "Mahsulot katalogi": "Каталог товаров", "Narx va xususiyatlar": "Цены и характеристики", "Telegram tugmasi": "Кнопка Telegram",
    "Onlayn to'lov, savat, admin panel yoki Telegram bot ham qo'shiladi. Har bir katta loyiha alohida hisoblanadi: biznesingiz haqida yozing, aniq narx va muddatni aytaman.": "Можно добавить онлайн-оплату, корзину, админ-панель или Telegram-бота. Каждый большой проект считается отдельно: напишите о своём бизнесе — назову точную цену и срок.",
    "Loyihani muhokama qilish ↗": "Обсудить проект ↗",
    "Qanday ishlaymiz": "Как мы работаем",
    "Yozasiz": "Пишете",
    "Biznesingiz va Instagram sahifangiz havolasini yuborasiz.": "Присылаете, чем занимаетесь, и ссылку на Instagram.",
    "Dizaynni tasdiqlaysiz": "Утверждаете дизайн",
    "Yoqmasa, yoqguncha o'zgartiramiz.": "Не нравится — меняем, пока не понравится.",
    "Oddiy 3–4 kunda, o'rta 1 hafta ichida. Domen ulanadi, telefonda tekshirib ko'rasiz.": "Простой — за 3–4 дня, средний — в течение недели. Подключаем домен, вы проверяете на телефоне.",
    "Keyin to'laysiz": "Потом оплачиваете",
    "Oldindan pul yo'q. 1 oy yordam sovg'a.": "Без предоплаты. 1 месяц поддержки в подарок.",
    "Qaysi daraja sizga mos?": "Какой уровень вам подходит?",
    "Telegram'ga qaytib, menga 3 narsani yozing, aniq narx va muddatni shu kuni aytaman:": "Вернитесь в Telegram и напишите мне 3 вещи — точную цену и срок скажу в тот же день:",
    "Biznesingiz nima bilan shug'ullanadi": "Чем занимается ваш бизнес",
    "Instagram sahifangiz havolasi (bo'lsa)": "Ссылка на ваш Instagram (если есть)",
    "Qaysi daraja yoqdi: oddiy, o'rta yoki katta": "Какой уровень понравился: простой, средний или большой",
    "Telegram'ga qaytish": "Вернуться в Telegram",
    "Buloglibog sanatoriyasi sayti": "Сайт санатория Buloglibog",
    "targetbot.uz sayti": "Сайт targetbot.uz",

    // ---------- Sarlavhalar ----------
    "TITLE::Muhammadbobur — Sotadigan sayt va Instagram reklama": "Muhammadbobur — продающие сайты и реклама в Instagram",
    "TITLE::Narxlar — Muhammadbobur Web": "Цены — Muhammadbobur Web",

    // ---------- Telegram'ga tayyor xabarlar ----------
    "TG::Salom! Sayt narxini bilmoqchi edim": "Здравствуйте! Хочу узнать цену сайта",
    "TG::Salom! Menga ham shunday sayt kerak": "Здравствуйте! Мне тоже нужен такой сайт",
    "TG::Salom! Menga ham shunaqa sayt kerak": "Здравствуйте! Мне нужен такой сайт",
    "TG::Salom! Menga ODDIY sayt kerak ($150–200)": "Здравствуйте! Мне нужен ПРОСТОЙ сайт ($150–200)",
    "TG::Salom! Menga O'RTA sayt kerak ($300–500)": "Здравствуйте! Мне нужен СРЕДНИЙ сайт ($300–500)",
    "TG::Salom! Menga katta sayt (onlayn do'kon yoki tizim) kerak": "Здравствуйте! Мне нужен большой сайт (интернет-магазин или система)"
  };
  var TG_PREFIX = ['Salom! Menga ham shunaqa sayt kerak. Biznesim: ', 'Здравствуйте! Мне нужен такой сайт. Мой бизнес: '];

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function tr(s) {
    var k = norm(s);
    if (!k) return null;
    if (Object.prototype.hasOwnProperty.call(D, k)) return D[k];
    // Lug'atda yo'q, lekin narx bo'lsa: "459 000 so'm" -> "459 000 сум"
    if (/\d.*so'm/.test(k)) return k.replace(/so'm/g, 'сум');
    return null;
  }
  window.t = function (s) { var r = tr(s); return r === null ? s : r; };

  function trText(node) {
    var v = node.nodeValue, r = tr(v);
    if (r === null || r === norm(v)) return;
    var lead = v.match(/^\s*/)[0], tail = v.match(/\s*$/)[0];
    node.nodeValue = lead + r + tail;
  }
  function trTgHref(a) {
    var href = a.getAttribute('href');
    if (!href || href.indexOf('t.me/') === -1) return;
    try {
      var u = new URL(href, location.href), text = u.searchParams.get('text');
      if (!text) return;
      var r = D['TG::' + text];
      if (!r && text.indexOf(TG_PREFIX[0]) === 0) r = TG_PREFIX[1] + text.slice(TG_PREFIX[0].length);
      if (!r || r === text) return;
      // encodeURIComponent: bo'sh joy "%20" bo'ladi ("+" emas) — Telegram to'g'ri ko'rsatadi
      a.setAttribute('href', u.origin + u.pathname + '?text=' + encodeURIComponent(r));
    } catch (e) {}
  }
  var ATTRS = ['placeholder', 'aria-label', 'alt', 'title', 'data-biz'];
  function trEl(el) {
    ATTRS.forEach(function (at) {
      var v = el.getAttribute && el.getAttribute(at);
      if (v) { var r = tr(v); if (r !== null && r !== v) el.setAttribute(at, r); }
    });
    if (el.tagName === 'A') trTgHref(el);
  }
  function walk(root) {
    if (root.nodeType === 3) { trText(root); return; }
    if (root.nodeType !== 1 || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(root.tagName)) return;
    trEl(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (n) {
        if (n.nodeType === 1) return /^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.tagName) ? 2 : 1;
        return 1;
      }
    });
    var n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) trText(n); else trEl(n); }
  }

  // Bosh sahifa sarlavhasi: ruschada so'z tartibi boshqacha
  function fixHero() {
    var h1 = document.querySelector('h1');
    var rot = document.getElementById('rotWord');
    if (!h1 || !rot || !h1.contains(rot)) return;
    var rotator = rot.closest('.rotator');
    h1.textContent = '';
    h1.append('Сделаю ');
    var acc = document.createElement('span'); acc.className = 'accent'; acc.textContent = 'продающий сайт';
    h1.append(acc, ' для ');
    h1.append(rotator);
  }

  function run() {
    var tk = 'TITLE::' + norm(document.title);
    if (D[tk]) document.title = D[tk];
    fixHero();
    walk(document.body);
    markSwitch();
    document.documentElement.classList.remove('i18n-wait');
    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        if (m.type === 'characterData') trText(m.target);
        else if (m.type === 'attributes') trEl(m.target);
        else m.addedNodes.forEach(walk);
      });
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['href', 'placeholder', 'aria-label', 'alt'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
