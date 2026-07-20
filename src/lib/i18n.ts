export type Lang = "uz" | "ru";

export const LANGS: Lang[] = ["uz", "ru"];
export const DEFAULT_LANG: Lang = "uz";

export function normalizeLang(v: string | undefined | null): Lang {
  return v === "ru" ? "ru" : "uz";
}

type Dict = Record<string, string>;

const uz: Dict = {
  "nav.about": "Festival haqida",
  "nav.program": "Dastur",
  "nav.gallery": "Lavhalar",
  "nav.faq": "Savol-javob",
  "nav.buy": "Bilet olish",

  // HERO
  "hero.eyebrow": "SOF EXPO SAMARQAND · 5-CHI NASHR",
  "hero.subtitle":
    "O'zbekistonning eng yirik xalqaro avto ekspo-festivali. Superkarlar, drift-shou, car audio chempionati, tuning va o'nlab interaktiv zonalar.",
  "hero.cta": "Bilet sotib olish",
  "hero.price_from": "Bilet narxi",
  "hero.badge_intl": "Xalqaro ekspo-festival",

  // ABOUT
  "about.eyebrow": "Festival haqida",
  "about.title": "O'zbekistonning eng yirik avto-festivali",
  "about.p1":
    "«SOF EXPO Samarqand» ko'rgazma markazida allaqachon 5-marta PROMOTORS SHOW mahalliy va xorijiy ishlab chiqaruvchilarni (dizel, benzin, elektro), ehtiyot qismlar, avtokimyo, shinalar, tuning va car-audio yechimlarini bitta maydonga jamlaydi.",
  "about.p2":
    "Dasturda — superkarlar va tuninglangan avtomobillar, professional drift-shou, avtozvuk (SPL) chempionati va ko'plab interaktiv zonalar.",
  "about.pill1": "5-chi nashr",
  "about.pill2": "2 kun",
  "about.pill3": "Xalqaro",
  "about.pill4": "Sentabr 2026",

  // STATS
  "stats.eyebrow": "Qisqacha",
  "stats.title": "PROMOTORS SHOW 2026 raqamlarda",
  "stats.visitors": "Kutilayotgan tashrifchilar",
  "stats.companies": "Ishtirokchi kompaniyalar",
  "stats.days": "Kun · ekspo, drift va SPL",
  "stats.years": "Yil ketma-ket",

  // PROGRAM
  "program.eyebrow": "Dastur",
  "program.title": "Festivalda nima bor",
  "program.exclusive": "Eksklyuziv avtomobillar",
  "program.exclusive_d": "Superkarlar va noyob avtomobillar namoyishi.",
  "program.drift": "Profi drift-shou",
  "program.drift_d": "Tajribali pilotlar bilan jonli drift zaezdlari.",
  "program.race": "Motorsiz poyga",
  "program.race_d": "Uy-qurilma avtomobillar — jamoalar musobaqasi.",
  "program.audio": "Avtozvuk (SPL)",
  "program.audio_d": "MDH havaskorlari orasida rasmiy chempionat.",
  "program.tuning": "Tuning konkurslari",
  "program.tuning_d": "Eng yaxshi qayta ishlangan avtomobillar namoyishi.",
  "program.zones": "Interaktiv zonalar",
  "program.zones_d": "Tashrifchilar uchun faol maydonchalar.",

  // WHAT TO SEE (participants)
  "see.eyebrow": "Ko'rgazmada",
  "see.title": "Ko'rgazmada nimalarni ko'rasiz",
  "see.salons": "Avtosalonlar",
  "see.parts": "Ehtiyot qismlar va butlovchilar",
  "see.chem": "Avtokimyo, moylar, bo'yoqlar",
  "see.tires": "Shina va disklar",
  "see.electro": "Elektromobillar",
  "see.tuning": "Tuning-atelyelar",
  "see.service": "Avtoservis va jihozlar",
  "see.insurance": "Sug'urta kompaniyalari",
  "see.media": "Ixtisoslashgan OAV",

  // GALLERY
  "gallery.eyebrow": "Lavhalar",
  "gallery.title": "Festival lavhalari",
  "gallery.caption": "Drift-shou · SPL avtozvuk chempionati · jamoa va yuzlab eksklyuziv avto",

  // 2025 RESULTS
  "res.eyebrow": "2025 · Ishonch",
  "res.title": "O'tgan yil natijalari",
  "res.companies": "kompaniya",
  "res.visitors": "tashrifchi",
  "res.sponsors": "homiy-brend",
  "res.desc":
    "28-may – 1-iyun 2025 · O'zbekiston va xorijdan 40+ kompaniya. Jonli drift-sessiyalar va MDH havaskorlari orasida SPL SHOW avtozvuk chempionati bo'lib o'tdi.",
  "res.caption": "Bitta festival — bitta jamoa · Samarqand, 2025",

  // BUY
  "buy.title": "Bilet sotib olish",
  "buy.subtitle": "Ma'lumotlaringizni kiriting — to'lovdan so'ng QR-kodli elektron bilet olasiz.",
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
  "buy.benefit1": "To'lovdan so'ng QR-kodli e-bilet darhol tayyor",
  "buy.benefit2": "Payme yoki Click orqali xavfsiz onlayn to'lov",
  "buy.benefit3": "Biletni telefonda ko'rsating — chop etish shart emas",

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

  // FAQ
  "faq.eyebrow": "Savol-javob",
  "faq.title": "Ko'p beriladigan savollar",
  "faq.q1": "Bilet qanday keladi?",
  "faq.a1": "To'lovdan so'ng QR-kodli elektron bilet shu saytda paydo bo'ladi. Uni telefoningizda ko'rsating yoki chop eting.",
  "faq.q2": "Bir bilet bilan necha kun kirish mumkin?",
  "faq.a2": "Har bir bilet festivalga bir marta kirish uchun. Ikkala kun uchun mos miqdorda bilet oling.",
  "faq.q3": "To'lovni qanday amalga oshiraman?",
  "faq.a3": "Payme yoki Click orqali onlayn to'laysiz. To'lov xavfsiz va bir zumda tasdiqlanadi.",
  "faq.q4": "Bilet bo'yicha savol bo'lsa?",
  "faq.a4": "Tashkilotchilar bilan bog'laning: ",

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
  "footer.tagline": "Xalqaro avto ekspo-festival",

  // COMMON
  "common.back": "Ortga",
  "common.home": "Bosh sahifa",
  "common.currency": "so'm",
  "common.loading": "Yuklanmoqda...",
  "common.each": "dona",
};

const ru: Dict = {
  "nav.about": "О фестивале",
  "nav.program": "Программа",
  "nav.gallery": "Кадры",
  "nav.faq": "Вопросы",
  "nav.buy": "Купить билет",

  "hero.eyebrow": "SOF EXPO SAMARKAND · 5-Й ВЫПУСК",
  "hero.subtitle":
    "Крупнейший международный авто экспо-фестиваль Узбекистана. Суперкары, дрифт-шоу, чемпионат по автозвуку, тюнинг и десятки интерактивных зон.",
  "hero.cta": "Купить билет",
  "hero.price_from": "Цена билета",
  "hero.badge_intl": "Международный экспо-фестиваль",

  "about.eyebrow": "О фестивале",
  "about.title": "Крупнейший автофестиваль Узбекистана",
  "about.p1":
    "Уже в 5-й раз в выставочном центре «SOF EXPO Samarkand» PROMOTORS SHOW собирает на одной площадке местных и зарубежных производителей (дизель, бензин, электро), запчасти, автохимию, шины, тюнинг и решения car-audio.",
  "about.p2":
    "В программе — суперкары и тюнингованные авто, профессиональное дрифт-шоу, чемпионат по автозвуку (SPL) и множество интерактивных зон.",
  "about.pill1": "5-й выпуск",
  "about.pill2": "2 дня",
  "about.pill3": "Междунар.",
  "about.pill4": "Сентябрь 2026",

  "stats.eyebrow": "Коротко",
  "stats.title": "PROMOTORS SHOW 2026 в цифрах",
  "stats.visitors": "Ожидаемые посетители",
  "stats.companies": "Компаний-участников",
  "stats.days": "Дня · экспо, дрифт и SPL",
  "stats.years": "Год подряд",

  "program.eyebrow": "Программа",
  "program.title": "Что в программе",
  "program.exclusive": "Эксклюзивные авто",
  "program.exclusive_d": "Суперкары и уникальные автомобили.",
  "program.drift": "Профи дрифт-шоу",
  "program.drift_d": "Живые заезды с опытными пилотами.",
  "program.race": "Безмоторная гонка",
  "program.race_d": "Самодельные машины — конкурс команд.",
  "program.audio": "Автозвук (SPL)",
  "program.audio_d": "Официальный чемпионат среди любителей СНГ.",
  "program.tuning": "Конкурсы тюнинга",
  "program.tuning_d": "Показ лучших доработанных авто.",
  "program.zones": "Интерактивные зоны",
  "program.zones_d": "Активные площадки для посетителей.",

  "see.eyebrow": "На выставке",
  "see.title": "Что вы увидите на выставке",
  "see.salons": "Автосалоны",
  "see.parts": "Запчасти и комплектующие",
  "see.chem": "Автохимия, масла, краски",
  "see.tires": "Шины и диски",
  "see.electro": "Электромобили",
  "see.tuning": "Тюнинг-ателье",
  "see.service": "Автосервис и оборудование",
  "see.insurance": "Страховые компании",
  "see.media": "Профильные СМИ",

  "gallery.eyebrow": "Кадры",
  "gallery.title": "Кадры с фестиваля",
  "gallery.caption": "Дрифт-шоу · чемпионат автозвука SPL · команда и сотни эксклюзивных авто",

  "res.eyebrow": "2025 · Доверие",
  "res.title": "Итоги прошлого года",
  "res.companies": "компаний",
  "res.visitors": "посетителей",
  "res.sponsors": "брендов-спонсоров",
  "res.desc":
    "28 мая – 1 июня 2025 · 40+ компаний из Узбекистана и зарубежья. Прошли живые дрифт-сессии и чемпионат по автозвуку SPL SHOW среди любителей СНГ.",
  "res.caption": "Один фестиваль — одна команда · Самарканд, 2025",

  "buy.title": "Покупка билета",
  "buy.subtitle": "Заполните данные — после оплаты вы получите электронный билет с QR-кодом.",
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
  "buy.benefit1": "Электронный билет с QR готов сразу после оплаты",
  "buy.benefit2": "Безопасная онлайн-оплата через Payme или Click",
  "buy.benefit3": "Покажите билет на телефоне — печатать не нужно",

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

  "faq.eyebrow": "Вопросы",
  "faq.title": "Частые вопросы",
  "faq.q1": "Как приходит билет?",
  "faq.a1": "После оплаты электронный билет с QR-кодом появится на этом сайте. Покажите его на телефоне или распечатайте.",
  "faq.q2": "Сколько дней действует один билет?",
  "faq.a2": "Каждый билет — один вход на фестиваль. На оба дня возьмите соответствующее количество билетов.",
  "faq.q3": "Как произвести оплату?",
  "faq.a3": "Оплата онлайн через Payme или Click. Платёж безопасный и подтверждается мгновенно.",
  "faq.q4": "Есть вопрос по билету?",
  "faq.a4": "Свяжитесь с организаторами: ",

  "contacts.eyebrow": "Контакты",
  "contacts.title": "Свяжитесь с нами",
  "contacts.phone": "Телефон",
  "contacts.email": "Email",
  "contacts.web": "Веб и соцсети",
  "contacts.address": "Адрес",

  "footer.rights": "Все права защищены",
  "footer.organizer": "Организатор",
  "footer.tagline": "Международный авто экспо-фестиваль",

  "common.back": "Назад",
  "common.home": "Главная",
  "common.currency": "сум",
  "common.loading": "Загрузка...",
  "common.each": "шт",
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
