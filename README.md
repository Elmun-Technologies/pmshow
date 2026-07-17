# PROMOTORS SHOW SAMARKAND 2026 — bilet sotuvchi sayt 🎟️

Avtomobil ko'rgazmasi va festivali uchun onlayn bilet sotish sayti.
Bir bilet narxi **120 000 so'm**. To'lov **Payme** va **Click** orqali, xaridorga
**QR-kodli elektron bilet** beriladi, kirishda QR skaner orqali tekshiriladi.

Til: **O'zbekcha + Ruscha** (yuqoridagi UZ/RU tugmasi orqali almashtiriladi).

---

## Imkoniyatlar

- 🏠 **Landing sahifa** — tadbir haqida, dastur, savol-javob, bilet olish formasi
- 🛒 **Checkout** — ism, telefon, email, biletlar soni → buyurtma yaratiladi
- 💳 **To'lov** — Payme (Merchant API) va Click (Shop API) to'liq integratsiya
- 🎫 **QR e-bilet** — har bir bilet uchun noyob QR-kod, chop etish/yuklab olish
- 🔐 **Admin panel** (`/admin`) — buyurtmalar, statistika, tushum
- 📷 **QR skaner** (`/admin/scan`) — kirishda biletni kamera yoki qo'lda tekshirish
- 🌐 Ikki til (uz/ru), mobil-moslashuvchan dizayn

## Texnologiyalar

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS** — dizayn
- **SQLite** (`better-sqlite3`) — ma'lumotlar bazasi (bitta `data/pmshow.db` fayli)
- **qrcode** — QR generatsiya

> Baza SQLite'da — oddiy VPS'da hech qanday tashqi xizmatsiz ishlaydi.
> Barcha SQL `src/lib/db.ts` faylida jamlangan, keyinchalik Postgres/Supabase'ga
> ko'chirish oson.

---

## O'rnatish

```bash
npm install
cp .env.example .env.local   # keyin qiymatlarni to'ldiring
npm run dev                  # http://localhost:3000
```

Ishlab chiqarish (production):

```bash
npm run build
npm start
```

## Muhit o'zgaruvchilari (`.env.local`)

`.env.example` ga qarang. Asosiylari:

| O'zgaruvchi | Tavsif |
|---|---|
| `APP_URL` | Saytning ommaviy manzili (prod: `https://...`) |
| `TICKET_PRICE_UZS` | Bilet narxi (standart `120000`) |
| `TICKET_SECRET` | Imzolash uchun maxfiy kalit (uzun tasodifiy satr) |
| `ADMIN_PASSWORD` | `/admin` paneliga kirish paroli |
| `PAYME_MERCHANT_ID`, `PAYME_KEY` | Payme kassa ma'lumotlari |
| `CLICK_SERVICE_ID`, `CLICK_SECRET_KEY`, `CLICK_MERCHANT_ID` | Click ma'lumotlari |
| `ALLOW_MOCK_PAYMENT` | `1` bo'lsa va to'lov kalitlari yo'q bo'lsa — test to'loviga ruxsat |

> **Muhim:** haqiqiy `PAYME_KEY` yoki `CLICK_SECRET_KEY` kiritilganda test
> ("mock") to'lovi avtomatik o'chadi.

---

## Payme'ni ulash

1. [business.payme.uz](https://business.payme.uz) da kassa oching, `MERCHANT_ID`
   va kassa **kalitini** oling.
2. Payme kabinetida **Endpoint URL** sifatida ko'rsating:
   ```
   https://SIZNING-DOMEN/api/payments/payme
   ```
3. `.env.local` ga `PAYME_MERCHANT_ID` va `PAYME_KEY` ni yozing.

Amalga oshirilgan metodlar: `CheckPerformTransaction`, `CreateTransaction`,
`PerformTransaction`, `CancelTransaction`, `CheckTransaction`, `GetStatement`.
Autentifikatsiya `Authorization: Basic` (login `Paycom`, parol — kassa kaliti)
orqali tekshiriladi.

## Click'ni ulash

Click kabinetida Prepare/Complete URL'larini ko'rsating:

```
Prepare:  https://SIZNING-DOMEN/api/payments/click/prepare
Complete: https://SIZNING-DOMEN/api/payments/click/complete
```

`.env.local` ga `CLICK_SERVICE_ID`, `CLICK_MERCHANT_ID`, `CLICK_SECRET_KEY`,
`CLICK_MERCHANT_USER_ID` ni yozing. `md5` imzo har bir so'rovda tekshiriladi.

---

## Admin panel

- `/admin` — parol bilan kiring (`ADMIN_PASSWORD`). Buyurtmalar ro'yxati,
  sotilgan biletlar, tushum statistikasi.
- `/admin/scan` — kirishda biletni tekshirish. Telefon kamerasi (Chromium
  `BarcodeDetector`) yoki kodni qo'lda kiritish. Bilet bir marta ishlatiladi:
  ikkinchi marta skanerlaganda "allaqachon ishlatilgan" deb ogohlantiradi.

## Bilet oqimi

```
Buyurtma (pending) → Payme/Click to'lov → PerformTransaction/Complete
   → buyurtma "paid" → QR biletlar yaratiladi → /order/<ID> sahifada ko'rinadi
   → kirishda /admin/scan orqali tekshiriladi (valid → used)
```

## Deploy

Payme/Click webhook'lari uchun **doimiy ishlaydigan Node server** kerak
(VPS tavsiya etiladi, chunki SQLite fayli saqlanishi lozim):

```bash
npm run build
APP_URL=https://sizning-domen npm start   # yoki pm2/systemd bilan
```

HTTPS majburiy (Payme/Click faqat https endpoint bilan ishlaydi). Nginx +
Let's Encrypt bilan reverse-proxy qiling.

> Serverless (Vercel) da SQLite fayli saqlanmaydi — u holda `src/lib/db.ts` ni
> Postgres/Supabase'ga ko'chirish kerak bo'ladi.

## Loyiha tuzilmasi

```
src/
  app/
    page.tsx                    # landing
    order/[id]/page.tsx         # buyurtma + QR biletlar
    admin/page.tsx              # admin dashboard
    admin/scan/page.tsx         # QR skaner
    api/
      orders/                   # buyurtma yaratish/holat
      payments/payme/           # Payme Merchant API
      payments/click/           # Click prepare/complete
      pay/mock/                 # test to'lovi
      admin/                    # login/logout/verify
  components/                   # UI komponentlar
  lib/
    config.ts                   # muhit o'zgaruvchilari
    db.ts                       # SQLite + migratsiya
    orders.ts                   # buyurtma/bilet mantig'i
    payme.ts / click.ts         # to'lov integratsiyasi
    i18n.ts                     # uz/ru tarjimalar
    qr.ts                       # QR generatsiya
    admin.ts                    # admin autentifikatsiya
```
