# IKKI TILLILIK (O'ZBEK / RUS) BO'YICHA QO'LLANMA

Sayt to'liq ikki tilda ishlaydi. **Barcha matn** `src/i18n/` papkasida — komponentlarda
bironta ham "qattiq yozilgan" matn qolmagan.

```
src/i18n/
├── uz.ts       ← O'zbekcha matnlar (ASOSIY / source of truth)
├── ru.ts       ← Ruscha matnlar
└── index.tsx   ← Provider, useT(), useLanguage(), formatYears(), usePageMeta()
```

---

## 1. Matnni o'zgartirish

Bitta so'zni o'zgartirish uchun **ikkala faylni** ham tahrirlang:

```ts
// src/i18n/uz.ts
home: {
  ctaTitle: "Farzandingiz kelajagiga bugundan sarmoya kiriting!",
}

// src/i18n/ru.ts
home: {
  ctaTitle: "Инвестируйте в будущее вашего ребёнка уже сегодня!",
}
```

> **Muhim:** `ru.ts` fayli `Dict` tipiga bog'langan (`export const ru: Dict = {...}`).
> Agar biror kalitni unutsangiz yoki noto'g'ri yozsangiz, `npm run build` **xato beradi**
> — ya'ni tarjimasiz qolgan matn saytga chiqib ketmaydi.

---

## 2. Yangi matn qo'shish

1. `uz.ts` ga yangi kalit qo'shing.
2. `ru.ts` ga **xuddi shu kalitni** ruscha matn bilan qo'shing.
3. Komponentda ishlating:

```tsx
import { useT } from "@/i18n";

function MyComponent() {
  const t = useT();
  return <h2>{t.home.ctaTitle}</h2>;
}
```

---

## 3. Til qanday tanlanadi

| Holat | Natija |
|---|---|
| Birinchi tashrif, brauzer tili rus | Sayt **RU** da ochiladi |
| Birinchi tashrif, boshqa til | Sayt **UZ** da ochiladi (asosiy til) |
| Foydalanuvchi UZ/RU tugmasini bosgan | Tanlov `localStorage` da saqlanadi va keyingi tashriflarda eslab qolinadi |

Til tugmasi navbar'da: kompyuterda telefon raqami yonida, telefonda hamburger menyu yonida.

---

## 4. Tilga bog'liq bo'lmagan ma'lumotlar

`src/data/site.ts` faylida **faqat** tarjima qilinmaydigan narsalar turadi:

- telefon raqami, Telegram/Instagram havolalari, Yandex xarita manzili
- ikonka nomlari (`ADVANTAGE_ICONS`, `DIRECTION_ICONS`)
- o'qituvchilar ro'yxati: `id`, rasm yo'li, guruh, staj **yillari (raqam)**
- to'garaklar jadvali: `club` va `day` kalitlari + vaqt

Matnlar esa `i18n` dan `id`/kalit orqali olinadi. Masalan o'qituvchi:

```ts
// site.ts — tilga bog'liq emas
{ id: "kamilova", photo: ..., group: "fan", years: 18 }

// uz.ts
kamilova: { name: "Kamilova Kamola", position: "Ingliz tili o'qituvchisi", ... }

// ru.ts
kamilova: { name: "Камилова Камола", position: "Учитель английского языка", ... }
```

Staj avtomatik to'g'ri yoziladi: `18 yil` / `18 лет`, `24 yil` / `24 года`, `31 yil` / `31 год`.

---

## 5. Yangi o'qituvchi qo'shish

1. `src/data/site.ts` → `TEACHERS` massiviga yangi qator qo'shing (`id`, `photo`, `group`, `years`).
2. `src/config/images.ts` → `teachers` ichiga rasm yo'lini qo'shing.
3. `src/i18n/uz.ts` va `src/i18n/ru.ts` → `teacherData` ichiga **xuddi shu `id`** bilan
   `name`, `position`, `education`, `achievements` qo'shing.
   (Yutuqlari bo'lmasa `achievements: ""` deb qoldiring — bu holda sayt uni ko'rsatmaydi.)

TypeScript `id` ni tekshiradi, shuning uchun xato yozib bo'lmaydi.

---

## 6. SEO haqida eslatma

Sahifa `<title>` va `description` ikkala tilda ham mavjud (`meta` bo'limida).
Server tomonda (SSR) **o'zbekcha** versiya beriladi — bu asosiy bozor tili va
Google indeksatsiyasi uchun to'g'ri tanlov. Foydalanuvchi RU ga o'tsa, brauzerda
sarlavha va description avtomatik ruschaga almashadi.

Agar kelajakda ruscha sahifalar ham alohida indekslanishi kerak bo'lsa,
`/ru/...` ko'rinishidagi alohida route'lar qo'shish kerak bo'ladi — hozircha bu shart emas.
