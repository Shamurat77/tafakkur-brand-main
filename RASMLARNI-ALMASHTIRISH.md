# RASMLARNI ALMASHTIRISH BO'YICHA QO'LLANMA

Saytdagi **barcha** rasmlar bitta fayldan boshqariladi:
`src/config/images.ts`

Hech bir komponentda rasm yo'li qattiq yozilmagan. Rasmni almashtirish uchun 2 ta yo'l bor:

1. **Eng oson:** yangi rasmni `public/images/...` ichiga **xuddi shu nom bilan** yuklang.
2. Yoki faylni istalgan nom bilan yuklab, `src/config/images.ts` dagi tegishli qatordagi yo'lni yangilang.

> Muhim: barcha yo'llar `/images/...` bilan boshlanishi shart. Tashqi havolalar (CDN) ishlatilmaydi.

---

## 1. Asosiy rasmlar — ✅ HAQIQIY RASMLAR O'RNATILGAN

| Kalit (images.ts) | Fayl yo'li | Nisbat | Hozirgi holat |
|---|---|---|---|
| `logo` | `public/images/logo.png` | 1:1 (shaffof PNG) | ✅ 512×512, foni shaffof |
| `schoolBuilding` | `public/images/school-building.jpg` | 16:9 | ✅ 1920×1080 |
| `heroBackground` | `public/images/school-building.jpg` | 16:9 | ✅ 1920×1080 |
| favicon | `public/favicon.png` | 1:1 | ✅ 180×180 |

> **Bino rasmi haqida:** asl fayl 500×285 px edi, 1920×1080 gacha kattalashtirildi.
> Ustidagi to'q ko'k qatlam tufayli ko'zga tashlanmaydi, lekin maktabdan asl
> yuqori sifatli rasm olsangiz, shu faylni almashtiring — kodni o'zgartirish shart emas.

---

## 2. Ustozlar rasmlari — nisbat **3:4 (vertikal)**, tavsiya: **900×1200 px**

| Kalit (images.ts) | Fayl yo'li | Ustoz |
|---|---|---|
| `teachers.kamilovaKamola` | `public/images/teachers/kamilova-kamola.svg` | Kamilova Kamola |
| `teachers.allabergenovaKarina` | `public/images/teachers/allabergenova-karina.svg` | Allabergenova Karina Shuxratovna |
| `teachers.ismoilovJasurbek` | `public/images/teachers/ismoilov-jasurbek.svg` | Ismoilov Jasurbek Ergash o'g'li |
| `teachers.xakimovSardor` | `public/images/teachers/xakimov-sardor.svg` | Xakimov Sardor |
| `teachers.asadovaMalohat` | `public/images/teachers/asadova-malohat.svg` | Asadova Malohat Salomovna |
| `teachers.bibosinovaRaya` | `public/images/teachers/bibosinova-raya.svg` | Bibosinova Raya Amanovna |
| `teachers.yaminovaNilufar` | `public/images/teachers/yaminova-nilufar.svg` | Yaminova Nilufar Faxriddinovna |
| `teachers.yusupovaDinara` | `public/images/teachers/yusupova-dinara.svg` | Yusupova Dinara Maratovna |
| `teachers.irmatovaShahnoza` | `public/images/teachers/irmatova-shahnoza.svg` | Irmatova Shahnoza Sabirjanovna |
| `teachers.murodbekovaSaida` | `public/images/teachers/murodbekova-saida.svg` | Murodbekova Saida Jo'rabayevna |

Hozircha bu yerda vaqtinchalik SVG placeholder turibdi. Haqiqiy `.jpg` rasmni yuklaganingizda
`src/config/images.ts` dagi kengaytmani `.svg` dan `.jpg` ga o'zgartiring. Masalan:

```ts
kamilovaKamola: "/images/teachers/kamilova-kamola.jpg",
```

---

## 3. To'garaklar rasmlari — nisbat **4:5 (vertikal)**, tavsiya: **900×1125 px**

| Kalit | Fayl yo'li |
|---|---|
| `clubs.futbol` | `public/images/clubs/futbol.svg` |
| `clubs.taekwondo` | `public/images/clubs/taekwondo.svg` |
| `clubs.arabTili` | `public/images/clubs/arab-tili.svg` |
| `clubs.nemisTili` | `public/images/clubs/nemis-tili.svg` |
| `clubs.koreysTili` | `public/images/clubs/koreys-tili.svg` |

---

## 4. Galereya — nisbat **1:1 (kvadrat)**, tavsiya: **1200×1200 px**

| Kalit | Fayl yo'li |
|---|---|
| `gallery[0]` | `public/images/gallery/1.svg` |
| `gallery[1]` | `public/images/gallery/2.svg` |
| `gallery[2]` | `public/images/gallery/3.svg` |
| `gallery[3]` | `public/images/gallery/4.svg` |
| `gallery[4]` | `public/images/gallery/5.svg` |
| `gallery[5]` | `public/images/gallery/6.svg` |

---

## 5. Placeholderlar (rasm topilmasa avtomatik ko'rsatiladi)

| Kalit | Fayl yo'li | Nisbat |
|---|---|---|
| `placeholders.teacher` | `public/images/placeholder-teacher.svg` | 3:4 |
| `placeholders.club` | `public/images/placeholder-club.svg` | 4:5 |
| `placeholders.gallery` | `public/images/placeholder-gallery.svg` | 1:1 |
| `placeholders.wide` | `public/images/placeholder-wide.svg` | 16:9 |

---

## 6. Foydali eslatmalar

- Barcha rasmlar `SmartImage` komponenti orqali chiqariladi: lazy-load, yuklanayotganda navy
  shimmer skeleton, xatolik bo'lsa placeholder'ga avtomatik qaytish.
- Ustoz suratlari `object-position: top center` bilan kesiladi — yuz kadr yuqorisida bo'lsin.
- Logotip faqat navy yoki shaffof fonda ishlatiladi; rangini o'zgartirmang, cho'zmang.
- Maktab binosi rasmi hero, "Maktab haqida" va "Qabul" sahifalarida navy overlay bilan qo'llanadi.
