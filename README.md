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
- **PostgreSQL** (`postgres.js`) — ma'lumotlar bazasi
- **qrcode** — QR generatsiya

> Baza Postgres'da — **Vercel**, Neon, Supabase yoki har qanday Postgres bilan
> ishlaydi. Sxema `src/lib/db.ts` da, ilova birinchi so'rovda jadvallarni
> avtomatik yaratadi (migratsiya).

---

## 🚀 Vercel'ga deploy (tavsiya etilgan yo'l)

1. Bu repozitoriyni **GitHub**'ga push qiling (allaqachon qilingan).
2. [vercel.com](https://vercel.com) → **Add New → Project** → repozitoriyni import qiling.
3. **Postgres baza ulang** (ikki variantdan biri):
   - **Vercel Postgres:** loyiha → **Storage** → **Create Database → Postgres**.
     Vercel avtomatik `POSTGRES_URL` env o'zgaruvchisini qo'shadi (kod uni o'qiydi).
   - **Neon** (bepul): [neon.tech](https://neon.tech) da baza yarating,
     connection string'ni oling va Vercel'da `DATABASE_URL` sifatida qo'shing.
4. **Environment Variables** qo'shing (Settings → Environment Variables):
   | O'zgaruvchi | Qiymat |
   |---|---|
   | `TICKET_SECRET` | uzun tasodifiy satr |
   | `ADMIN_PASSWORD` | admin paroli |
   | `APP_URL` | `https://sizning-loyiha.vercel.app` |
   | `PAYME_MERCHANT_ID`, `PAYME_KEY` | Payme kalitlari (bo'lsa) |
   | `CLICK_SERVICE_ID`, `CLICK_MERCHANT_ID`, `CLICK_SECRET_KEY` | Click kalitlari (bo'lsa) |
   | `ALLOW_MOCK_PAYMENT` | to'lov kalitlari yo'q bo'lsa `1` (test), aks holda o'chirilsin |
5. **Deploy** bosing. Tayyor — sayt `https://...vercel.app` da ochiladi.

> Payme/Click endpoint'lari (`/api/payments/...`) Vercel'da to'liq ishlaydi.
> Faqat Payme/Click kabinetlarida webhook URL sifatida Vercel domeningizni ko'rsating.

---

## Mahalliy ishga tushirish

```bash
npm install
cp .env.example .env.local     # DATABASE_URL va boshqalarni to'ldiring
npm run dev                    # http://localhost:3000
```

Postgres kerak — mahalliy yoki bulutdagi (Neon/Supabase) connection string'ni
`.env.local` dagi `DATABASE_URL` ga yozing.

Production:

```bash
npm run build && npm start
```

## Muhit o'zgaruvchilari (`.env.example`)

| O'zgaruvchi | Tavsif |
|---|---|
| `DATABASE_URL` | **Majburiy.** Postgres ulanish satri (Vercel `POSTGRES_URL` ham o'qiladi) |
| `APP_URL` | Saytning ommaviy manzili (prod: `https://...`) |
| `TICKET_PRICE_UZS` | Bilet narxi (standart `120000`) |
| `TICKET_SECRET` | Imzolash uchun maxfiy kalit |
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
2. Payme kabinetida **Endpoint URL**:
   ```
   https://SIZNING-DOMEN/api/payments/payme
   ```
3. `PAYME_MERCHANT_ID` va `PAYME_KEY` ni env'ga yozing.

Amalga oshirilgan metodlar: `CheckPerformTransaction`, `CreateTransaction`,
`PerformTransaction`, `CancelTransaction`, `CheckTransaction`, `GetStatement`.
Autentifikatsiya `Authorization: Basic` (login `Paycom`, parol — kassa kaliti).

## Click'ni ulash

Click kabinetida:
```
Prepare:  https://SIZNING-DOMEN/api/payments/click/prepare
Complete: https://SIZNING-DOMEN/api/payments/click/complete
```
`CLICK_SERVICE_ID`, `CLICK_MERCHANT_ID`, `CLICK_SECRET_KEY`,
`CLICK_MERCHANT_USER_ID` ni env'ga yozing. `md5` imzo har so'rovda tekshiriladi.

---

## Admin panel

- `/admin` — parol bilan kiring (`ADMIN_PASSWORD`). Buyurtmalar, sotilgan
  biletlar, tushum statistikasi.
- `/admin/scan` — kirishda biletni tekshirish. Telefon kamerasi (Chromium
  `BarcodeDetector`) yoki kodni qo'lda kiritish. Bilet bir marta ishlatiladi.

## Bilet oqimi

```
Buyurtma (pending) → Payme/Click to'lov → PerformTransaction/Complete
   → buyurtma "paid" → QR biletlar yaratiladi → /order/<ID> sahifada ko'rinadi
   → kirishda /admin/scan orqali tekshiriladi (valid → used)
```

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
    db.ts                       # Postgres ulanish + migratsiya
    orders.ts                   # buyurtma/bilet mantig'i
    payme.ts / click.ts         # to'lov integratsiyasi
    i18n.ts                     # uz/ru tarjimalar
    qr.ts                       # QR generatsiya
    admin.ts                    # admin autentifikatsiya
```
