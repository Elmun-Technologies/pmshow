export type Lang = "uz" | "ru";

export const LANGS: Lang[] = ["uz", "ru"];
export const DEFAULT_LANG: Lang = "uz";

export function normalizeLang(v: string | undefined | null): Lang {
  return v === "ru" ? "ru" : "uz";
}

type Dict = Record<string, string>;

const uz: Dict = {
  "nav.about": "Tadbir haqida",
  "nav.buy": "Bilet olish",
  "nav.program": "Dastur",
  "nav.faq": "Savol-javob",

  "hero.badge": "Xalqaro ko'rgazma va festival",
  "hero.title": "PROMOTORS SHOW SAMARQAND 2026",
  "hero.subtitle":
    "Avtomobil sanoati ko'rgazmasi va festivali. Drift, car audio, tuning, detailing va yana ko'plab qiziqarli tadbirlar.",
  "hero.dates": "7–9 avgust, 2026",
  "hero.venue": "SOF EXPO Samarqand",
  "hero.cta": "Bilet sotib olish",
  "hero.price_from": "Bilet narxi",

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

  "pay.choose": "To'lov usulini tanlang",
  "pay.payme": "Payme orqali to'lash",
  "pay.click": "Click orqali to'lash",
  "pay.mock": "Test to'lovi (demo)",
  "pay.mock_note": "Diqqat: haqiqiy to'lov kalitlari hali ulanmagan. Bu tugma test rejimida buyurtmani to'langan deb belgilaydi.",
  "pay.order_no": "Buyurtma raqami",

  "order.title": "Buyurtma holati",
  "order.pending": "To'lov kutilmoqda",
  "order.pending_desc": "To'lovni yakunlang. To'lov tasdiqlangach biletlaringiz shu sahifada paydo bo'ladi.",
  "order.paid": "To'lov qabul qilindi ✅",
  "order.paid_desc": "Rahmat! Quyidagi QR-kodli biletlaringizni festivalga kirishda ko'rsating.",
  "order.canceled": "Buyurtma bekor qilingan",
  "order.ticket": "Bilet",
  "order.download": "Biletni yuklab olish",
  "order.print": "Chop etish",
  "order.buyer": "Xaridor",
  "order.qty": "Biletlar",
  "order.amount": "Summa",
  "order.retry_pay": "To'lovni yakunlash",
  "order.ticket_used": "Ishlatilgan",
  "order.ticket_valid": "Yaroqli",

  "info.about_title": "Tadbir haqida",
  "info.about_1":
    "2026-yil 7–9-avgust kunlari «SOF EXPO Samarqand»da xalqaro «PROMOTORS SHOW SAMARQAND 2026» ko'rgazma va festivali bo'lib o'tadi — avtomobil sanoati mutaxassislari va sohaga qiziquvchilar uchun tadbir.",
  "info.about_2":
    "Dasturda: superkarlar namoyishi, retro va tuning avtomobillar, drift-shou, car audio musobaqasi, avto-auksion va test-drayv. Ko'rgazmada avtomobillar, ehtiyot qismlar, avtokimyo, shinalar, car audio va boshqa komponentlar taqdim etiladi.",
  "info.stat_visitors": "kutilayotgan tashrifchilar",
  "info.stat_days": "kun davomida",
  "info.stat_price": "so'm — bilet",

  "program.title": "Dastur yo'nalishlari",
  "program.drift": "Drift-shou",
  "program.drift_d": "Rear-wheel drive avtomobillar musobaqasi va professional drift namoyishi.",
  "program.audio": "Car Audio / SPL",
  "program.audio_d": "SPL Car Audio chempionati — ovoz kuchi bo'yicha musobaqa.",
  "program.tuning": "Autotuning (SPL)",
  "program.tuning_d": "Body, interior, exterior va boshqa sinflarda tuning chempionati.",
  "program.retro": "Retro avtomobillar",
  "program.retro_d": "Vintage va nodir avtomobillar namoyishi.",
  "program.supercars": "Superkarlar rally",
  "program.supercars_d": "Shahar diqqatga sazovor joylari bo'ylab superkarlar yurishi.",
  "program.carts": "Home-made poyga",
  "program.carts_d": "Motorsiz uy-qurilma avtomobillarda O'zbekistonda ilk bor poyga.",

  "faq.title": "Ko'p beriladigan savollar",
  "faq.q1": "Bilet qanday keladi?",
  "faq.a1": "To'lovdan so'ng QR-kodli elektron bilet shu saytda paydo bo'ladi. Uni telefoningizda ko'rsating yoki chop eting.",
  "faq.q2": "Bir bilet bilan necha kun kirish mumkin?",
  "faq.a2": "Har bir bilet festivalga bir marta kirish uchun. Bir nechta kun uchun mos miqdorda bilet oling.",
  "faq.q3": "To'lovni qanday amalga oshiraman?",
  "faq.a3": "Payme yoki Click orqali onlayn to'laysiz. To'lov xavfsiz va bir zumda tasdiqlanadi.",
  "faq.q4": "Biletni qaytarib bo'ladimi?",
  "faq.a4": "Bilet qaytarish bo'yicha savollar uchun tashkilotchilar bilan bog'laning: " ,

  "footer.rights": "Barcha huquqlar himoyalangan",
  "footer.organizer": "Tashkilotchi",
  "footer.contacts": "Aloqa",
  "footer.follow": "Ijtimoiy tarmoqlar",

  "common.back": "Ortga",
  "common.home": "Bosh sahifa",
  "common.currency": "so'm",
  "common.loading": "Yuklanmoqda...",
  "common.each": "dona",
};

const ru: Dict = {
  "nav.about": "О событии",
  "nav.buy": "Купить билет",
  "nav.program": "Программа",
  "nav.faq": "Вопросы",

  "hero.badge": "Международная выставка и фестиваль",
  "hero.title": "PROMOTORS SHOW SAMARKAND 2026",
  "hero.subtitle":
    "Выставка и фестиваль автомобильной индустрии. Дрифт, car audio, тюнинг, детейлинг и множество ярких активностей.",
  "hero.dates": "7–9 августа, 2026",
  "hero.venue": "SOF EXPO Самарканд",
  "hero.cta": "Купить билет",
  "hero.price_from": "Цена билета",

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

  "pay.choose": "Выберите способ оплаты",
  "pay.payme": "Оплатить через Payme",
  "pay.click": "Оплатить через Click",
  "pay.mock": "Тестовая оплата (демо)",
  "pay.mock_note": "Внимание: реальные ключи оплаты ещё не подключены. Эта кнопка помечает заказ оплаченным в тестовом режиме.",
  "pay.order_no": "Номер заказа",

  "order.title": "Статус заказа",
  "order.pending": "Ожидается оплата",
  "order.pending_desc": "Завершите оплату. После подтверждения ваши билеты появятся на этой странице.",
  "order.paid": "Оплата принята ✅",
  "order.paid_desc": "Спасибо! Покажите билеты с QR-кодом на входе на фестиваль.",
  "order.canceled": "Заказ отменён",
  "order.ticket": "Билет",
  "order.download": "Скачать билет",
  "order.print": "Печать",
  "order.buyer": "Покупатель",
  "order.qty": "Билеты",
  "order.amount": "Сумма",
  "order.retry_pay": "Завершить оплату",
  "order.ticket_used": "Использован",
  "order.ticket_valid": "Действителен",

  "info.about_title": "О событии",
  "info.about_1":
    "7–9 августа 2026 года в «SOF EXPO Самарканд» пройдёт международная выставка и фестиваль «PROMOTORS SHOW SAMARKAND 2026» — событие для специалистов автоиндустрии и всех интересующихся.",
  "info.about_2":
    "В программе: показ суперкаров, ретро и тюнингованные авто, дрифт-шоу, соревнование car audio, аукцион и тест-драйв. На выставке представлены автомобили, автозапчасти, автохимия, шины, car audio и другие компоненты.",
  "info.stat_visitors": "ожидаемых посетителей",
  "info.stat_days": "дня",
  "info.stat_price": "сум — билет",

  "program.title": "Направления программы",
  "program.drift": "Дрифт-шоу",
  "program.drift_d": "Соревнование заднеприводных авто и профессиональный дрифт.",
  "program.audio": "Car Audio / SPL",
  "program.audio_d": "Чемпионат SPL Car Audio — соревнование по мощности звука.",
  "program.tuning": "Автотюнинг (SPL)",
  "program.tuning_d": "Чемпионат по тюнингу: body, interior, exterior и другие классы.",
  "program.retro": "Ретро-автомобили",
  "program.retro_d": "Показ винтажных и редких автомобилей.",
  "program.supercars": "Ралли суперкаров",
  "program.supercars_d": "Проезд суперкаров по достопримечательностям города.",
  "program.carts": "Гонки на самоделках",
  "program.carts_d": "Впервые в Узбекистане — гонки на безмоторных самодельных авто.",

  "faq.title": "Частые вопросы",
  "faq.q1": "Как приходит билет?",
  "faq.a1": "После оплаты электронный билет с QR-кодом появится на этом сайте. Покажите его на телефоне или распечатайте.",
  "faq.q2": "Сколько дней действует один билет?",
  "faq.a2": "Каждый билет — один вход на фестиваль. На несколько дней возьмите соответствующее количество билетов.",
  "faq.q3": "Как произвести оплату?",
  "faq.a3": "Оплата онлайн через Payme или Click. Платёж безопасный и подтверждается мгновенно.",
  "faq.q4": "Можно ли вернуть билет?",
  "faq.a4": "По вопросам возврата свяжитесь с организаторами: ",

  "footer.rights": "Все права защищены",
  "footer.organizer": "Организатор",
  "footer.contacts": "Контакты",
  "footer.follow": "Соцсети",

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
