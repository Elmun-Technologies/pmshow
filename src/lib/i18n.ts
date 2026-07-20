export type Lang = "uz" | "ru";

export const LANGS: Lang[] = ["uz", "ru"];
export const DEFAULT_LANG: Lang = "uz";

export function normalizeLang(v: string | undefined | null): Lang {
  return v === "ru" ? "ru" : "uz";
}

type Dict = Record<string, string>;

const uz: Dict = {
  // NAV
  "nav.experience": "Nima bo'ladi",
  "nav.gallery": "Lavhalar",
  "nav.faq": "Savol-javob",
  "nav.buy": "Bilet olish",

  // HERO
  "hero.kicker": "12–13 SENTABR 2026 · SOF EXPO SAMARQAND",
  "hero.tagline":
    "Professional drift-shou, SPL avtozvuk chempionati, yuzlab superkar va moto — O'zbekistonning eng katta avto-festivali. 2 kun to'xtovsiz shou va emotsiya.",
  "hero.cta": "Bilet sotib olish",
  "hero.cta_price": "atigi 120 000 so'm",
  "hero.secondary": "Nima bo'lishini ko'rish",
  "hero.trust1": "QR e-bilet bir zumda",
  "hero.trust2": "Payme · Click orqali xavfsiz",
  "hero.trust3": "Rasmiy tashkilotchi",

  // COUNTDOWN
  "cd.title": "Festivalgacha qoldi",
  "cd.d": "kun",
  "cd.h": "soat",
  "cd.m": "daqiqa",
  "cd.s": "soniya",

  // EXPERIENCE
  "exp.eyebrow": "Sizni nima kutmoqda",
  "exp.title": "2 kun to'xtovsiz shou va adrenalin",
  "exp.subtitle": "Bir bilet — festivalning barcha zonalari va namoyishlariga kirish.",
  "exp.drift_t": "Professional drift-shou",
  "exp.drift_d": "Tajribali pilotlar, tutun va g'ildirak chiyillashi — jonli va eng yaqindan. Yilning eng kuchli drift zaezdlari.",
  "exp.power_t": "Burnout va kuch namoyishi",
  "exp.power_d": "Dvigatel gulduroshi, tutun bulutlari va haqiqiy quvvat. Nafasingizni ichingizga yutasiz.",
  "exp.cars_t": "Yuzlab superkar, moto va tuning",
  "exp.cars_d": "Eksklyuziv, tuninglangan va retro avtomobillar, sport-mototsikllar — hammasi bitta maydonda.",
  "exp.creative_t": "Ijodiy va oilaviy zonalar",
  "exp.creative_d": "Motorsiz poyga, interaktiv maydonchalar va food-court — butun oila uchun bayram.",

  // HIGHLIGHTS (quick icons)
  "hl.drift": "Drift-shou",
  "hl.power": "Burnout",
  "hl.cars": "100+ superkar",
  "hl.spl": "SPL avtozvuk",
  "hl.moto": "Moto-shou",
  "hl.family": "Oilaviy zona",

  // SOCIAL PROOF
  "proof.eyebrow": "Ishonch",
  "proof.title": "O'tgan yili 15 500+ kishi tashrif buyurdi",
  "proof.desc":
    "PROMOTORS SHOW — Samarqanddagi eng katta avto-hodisa. 40+ brend, jonli drift-sessiyalar va MDH bo'yicha SPL avtozvuk chempionati. Bu yil yanada kattaroq bo'ladi — 17 000+ tashrifchi kutilmoqda.",
  "proof.s1_big": "15 500+",
  "proof.s1_small": "o'tgan yilgi tashrifchilar",
  "proof.s2_big": "40+",
  "proof.s2_small": "brend va ishtirokchi",
  "proof.s3_big": "5-chi",
  "proof.s3_small": "yil ketma-ket",
  "proof.s4_big": "2",
  "proof.s4_small": "kun to'xtovsiz shou",

  // GALLERY
  "gallery.eyebrow": "Lavhalar",
  "gallery.title": "O'tgan festivaldan lavhalar",
  "gallery.caption": "Drift-shou · SPL avtozvuk · yuzlab eksklyuziv avto va moto",

  // OFFER / BUY
  "offer.eyebrow": "Bilet",
  "offer.title": "Biletingizni hoziroq oling",
  "offer.subtitle": "Navbatda turmang — QR-kodli e-bilet to'lovdan so'ng darhol tayyor bo'ladi.",
  "offer.incl_title": "Biletga nima kiradi",
  "offer.incl1": "Festival hududiga to'liq kirish",
  "offer.incl2": "Drift-shou, SPL va barcha namoyishlar",
  "offer.incl3": "Superkar, tuning va moto ekspozitsiyasi",
  "offer.incl4": "Interaktiv va oilaviy zonalar",
  "offer.price_label": "Kirish bileti",
  "offer.badge": "Eng ommabop",

  // BUY FORM
  "buy.title": "Bilet rasmiylashtirish",
  "buy.subtitle": "Ma'lumotlaringizni kiriting — to'lovdan so'ng QR-kodli e-bilet olasiz.",
  "buy.name": "Ism-familiya",
  "buy.name_ph": "Masalan: Alisher Karimov",
  "buy.phone": "Telefon raqami",
  "buy.email": "Email (ixtiyoriy)",
  "buy.email_ph": "chek shu manzilga yuboriladi",
  "buy.qty": "Biletlar soni",
  "buy.unit_price": "1 bilet narxi",
  "buy.total": "Jami to'lov",
  "buy.submit": "To'lovga o'tish",
  "buy.processing": "Kuting...",
  "buy.err_name": "Ism-familiyani kiriting",
  "buy.err_phone": "To'g'ri telefon raqamini kiriting",
  "buy.err_generic": "Xatolik yuz berdi. Qaytadan urinib ko'ring.",

  // PAY
  "pay.choose": "To'lov usulini tanlang",
  "pay.payme": "Payme orqali to'lash",
  "pay.click": "Click orqali to'lash",
  "pay.mock": "Test to'lovi (demo)",
  "pay.mock_note": "Diqqat: haqiqiy to'lov kalitlari hali ulanmagan. Bu tugma test rejimida buyurtmani to'langan deb belgilaydi.",
  "pay.order_no": "Buyurtma raqami",

  // ORDER
  "order.title": "Buyurtma holati",
  "order.pending": "To'lov kutilmoqda",
  "order.pending_desc": "To'lovni yakunlang. Tasdiqlangach biletlaringiz shu sahifada paydo bo'ladi.",
  "order.paid": "To'lov qabul qilindi",
  "order.paid_desc": "Rahmat! Quyidagi QR-kodli biletlarni festivalga kirishda ko'rsating.",
  "order.canceled": "Buyurtma bekor qilingan",
  "order.ticket": "Bilet",
  "order.print": "Chop etish",
  "order.buyer": "Xaridor",
  "order.qty": "Biletlar",
  "order.amount": "Summa",
  "order.ticket_used": "Ishlatilgan",
  "order.ticket_valid": "Yaroqli",

  // FINAL CTA
  "final.title": "Joyingizni hoziroq band qiling",
  "final.sub": "O'zbekistonning eng katta avto-festivali. Kutib qolmang — biletni bugun oling.",
  "final.btn": "Bilet olish",

  // FAQ
  "faq.eyebrow": "Savol-javob",
  "faq.title": "Ko'p beriladigan savollar",
  "faq.q1": "Bilet qanday keladi?",
  "faq.a1": "To'lovdan so'ng QR-kodli elektron bilet shu saytda darhol paydo bo'ladi. Uni telefoningizda ko'rsating yoki chop eting — chipta shart emas.",
  "faq.q2": "Festival qachon bo'ladi?",
  "faq.a2": "12–13 sentabr, 2026 · «SOF EXPO Samarqand». Aniq vaqt jadvali festival oldidan e'lon qilinadi.",
  "faq.q3": "To'lovni qanday amalga oshiraman?",
  "faq.a3": "Payme yoki Click orqali onlayn to'laysiz. To'lov xavfsiz va bir zumda tasdiqlanadi.",
  "faq.q4": "Bir bilet bilan necha marta kirish mumkin?",
  "faq.a4": "Har bir bilet — festivalga bir marta kirish uchun. Bir necha kishi yoki kun uchun mos miqdorda bilet oling.",
  "faq.q5": "Bilet bo'yicha savol bo'lsa?",
  "faq.a5": "Tashkilotchilar bilan bog'laning: ",

  // CONTACTS
  "contacts.eyebrow": "Aloqa",
  "contacts.title": "Biz bilan bog'laning",
  "contacts.phone": "Telefon",
  "contacts.email": "Email",
  "contacts.web": "Veb va ijtimoiy tarmoqlar",
  "contacts.address": "Manzil",

  // FOOTER
  "footer.rights": "Barcha huquqlar himoyalangan",
  "footer.organizer": "Tashkilotchi",
  "footer.tagline": "O'zbekistonning eng katta avto ekspo-festivali",

  // COMMON
  "common.back": "Ortga",
  "common.home": "Bosh sahifa",
  "common.currency": "so'm",
  "common.loading": "Yuklanmoqda...",
  "common.each": "dona",
  "common.secure": "Xavfsiz to'lov",
};

const ru: Dict = {
  "nav.experience": "Что будет",
  "nav.gallery": "Кадры",
  "nav.faq": "Вопросы",
  "nav.buy": "Купить билет",

  "hero.kicker": "12–13 СЕНТЯБРЯ 2026 · SOF EXPO SAMARKAND",
  "hero.tagline":
    "Профессиональное дрифт-шоу, чемпионат по автозвуку SPL, сотни суперкаров и мото — крупнейший автофестиваль Узбекистана. 2 дня нон-стоп шоу и эмоций.",
  "hero.cta": "Купить билет",
  "hero.cta_price": "всего 120 000 сум",
  "hero.secondary": "Смотреть, что будет",
  "hero.trust1": "QR-билет мгновенно",
  "hero.trust2": "Безопасно через Payme · Click",
  "hero.trust3": "Официальный организатор",

  "cd.title": "До фестиваля осталось",
  "cd.d": "дней",
  "cd.h": "часов",
  "cd.m": "минут",
  "cd.s": "секунд",

  "exp.eyebrow": "Что вас ждёт",
  "exp.title": "2 дня нон-стоп шоу и адреналина",
  "exp.subtitle": "Один билет — вход во все зоны и на все шоу фестиваля.",
  "exp.drift_t": "Профессиональное дрифт-шоу",
  "exp.drift_d": "Опытные пилоты, дым и визг покрышек — вживую и вблизи. Самые мощные дрифт-заезды года.",
  "exp.power_t": "Бёрнаут и шоу мощности",
  "exp.power_d": "Рёв моторов, облака дыма и настоящая сила. Захватывает дух.",
  "exp.cars_t": "Сотни суперкаров, мото и тюнинг",
  "exp.cars_d": "Эксклюзивные, тюнингованные и ретро авто, спортбайки — всё на одной площадке.",
  "exp.creative_t": "Творческие и семейные зоны",
  "exp.creative_d": "Безмоторная гонка, интерактивные площадки и фуд-корт — праздник для всей семьи.",

  "hl.drift": "Дрифт-шоу",
  "hl.power": "Бёрнаут",
  "hl.cars": "100+ суперкаров",
  "hl.spl": "Автозвук SPL",
  "hl.moto": "Мото-шоу",
  "hl.family": "Семейная зона",

  "proof.eyebrow": "Доверие",
  "proof.title": "В прошлом году пришло 15 500+ человек",
  "proof.desc":
    "PROMOTORS SHOW — крупнейшее авто-событие Самарканда. 40+ брендов, живые дрифт-сессии и чемпионат по автозвуку SPL. В этом году будет ещё масштабнее — ожидается 17 000+ посетителей.",
  "proof.s1_big": "15 500+",
  "proof.s1_small": "посетителей в прошлом году",
  "proof.s2_big": "40+",
  "proof.s2_small": "брендов и участников",
  "proof.s3_big": "5-й",
  "proof.s3_small": "год подряд",
  "proof.s4_big": "2",
  "proof.s4_small": "дня нон-стоп шоу",

  "gallery.eyebrow": "Кадры",
  "gallery.title": "Кадры с прошлого фестиваля",
  "gallery.caption": "Дрифт-шоу · автозвук SPL · сотни эксклюзивных авто и мото",

  "offer.eyebrow": "Билет",
  "offer.title": "Возьмите билет прямо сейчас",
  "offer.subtitle": "Не стойте в очереди — электронный билет с QR готов сразу после оплаты.",
  "offer.incl_title": "Что входит в билет",
  "offer.incl1": "Полный вход на территорию фестиваля",
  "offer.incl2": "Дрифт-шоу, SPL и все выступления",
  "offer.incl3": "Экспозиция суперкаров, тюнинга и мото",
  "offer.incl4": "Интерактивные и семейные зоны",
  "offer.price_label": "Входной билет",
  "offer.badge": "Популярный",

  "buy.title": "Оформление билета",
  "buy.subtitle": "Заполните данные — после оплаты вы получите e-билет с QR-кодом.",
  "buy.name": "Имя и фамилия",
  "buy.name_ph": "Например: Алишер Каримов",
  "buy.phone": "Номер телефона",
  "buy.email": "Email (необязательно)",
  "buy.email_ph": "на этот адрес придёт чек",
  "buy.qty": "Количество билетов",
  "buy.unit_price": "Цена за 1 билет",
  "buy.total": "Итого к оплате",
  "buy.submit": "Перейти к оплате",
  "buy.processing": "Подождите...",
  "buy.err_name": "Введите имя и фамилию",
  "buy.err_phone": "Введите корректный номер телефона",
  "buy.err_generic": "Произошла ошибка. Попробуйте ещё раз.",

  "pay.choose": "Выберите способ оплаты",
  "pay.payme": "Оплатить через Payme",
  "pay.click": "Оплатить через Click",
  "pay.mock": "Тестовая оплата (демо)",
  "pay.mock_note": "Внимание: реальные ключи оплаты ещё не подключены. Эта кнопка помечает заказ оплаченным в тестовом режиме.",
  "pay.order_no": "Номер заказа",

  "order.title": "Статус заказа",
  "order.pending": "Ожидается оплата",
  "order.pending_desc": "Завершите оплату. После подтверждения билеты появятся на этой странице.",
  "order.paid": "Оплата принята",
  "order.paid_desc": "Спасибо! Покажите билеты с QR-кодом на входе на фестиваль.",
  "order.canceled": "Заказ отменён",
  "order.ticket": "Билет",
  "order.print": "Печать",
  "order.buyer": "Покупатель",
  "order.qty": "Билеты",
  "order.amount": "Сумма",
  "order.ticket_used": "Использован",
  "order.ticket_valid": "Действителен",

  "final.title": "Забронируйте место прямо сейчас",
  "final.sub": "Крупнейший автофестиваль Узбекистана. Не откладывайте — берите билет сегодня.",
  "final.btn": "Купить билет",

  "faq.eyebrow": "Вопросы",
  "faq.title": "Частые вопросы",
  "faq.q1": "Как приходит билет?",
  "faq.a1": "После оплаты электронный билет с QR-кодом появится на сайте сразу. Покажите его на телефоне или распечатайте — бумажный не нужен.",
  "faq.q2": "Когда пройдёт фестиваль?",
  "faq.a2": "12–13 сентября 2026 · «SOF EXPO Samarkand». Точное расписание объявляется перед фестивалем.",
  "faq.q3": "Как произвести оплату?",
  "faq.a3": "Оплата онлайн через Payme или Click. Платёж безопасный и подтверждается мгновенно.",
  "faq.q4": "Сколько входов даёт один билет?",
  "faq.a4": "Каждый билет — один вход на фестиваль. На несколько человек или дней возьмите нужное количество билетов.",
  "faq.q5": "Есть вопрос по билету?",
  "faq.a5": "Свяжитесь с организаторами: ",

  "contacts.eyebrow": "Контакты",
  "contacts.title": "Свяжитесь с нами",
  "contacts.phone": "Телефон",
  "contacts.email": "Email",
  "contacts.web": "Веб и соцсети",
  "contacts.address": "Адрес",

  "footer.rights": "Все права защищены",
  "footer.organizer": "Организатор",
  "footer.tagline": "Крупнейший авто экспо-фестиваль Узбекистана",

  "common.back": "Назад",
  "common.home": "Главная",
  "common.currency": "сум",
  "common.loading": "Загрузка...",
  "common.each": "шт",
  "common.secure": "Безопасная оплата",
};

const DICTS: Record<Lang, Dict> = { uz, ru };

export function t(lang: Lang, key: string): string {
  return DICTS[lang][key] ?? DICTS[DEFAULT_LANG][key] ?? key;
}

export function translator(lang: Lang) {
  return (key: string) => t(lang, key);
}

/** So'm formatlash: 120000 -> "120 000" */
export function formatSom(n: number): string {
  return n.toLocaleString("ru-RU").replace(/,/g, " ");
}
