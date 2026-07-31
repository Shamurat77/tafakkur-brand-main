# Tafakkur Brand

Create a premium, modern multi-page website for "TAFAKKUR XALQARO MAKTABI" (Tafakkur International School) — a private international school in Tashkent, Uzbekistan. The entire site must be in Uzbek (Latin script).

=== BRAND IDENTITY & DESIGN SYSTEM (STRICT) ===
Use ONLY these 3 colors across the whole site — no other accent colors:
- Deep Navy: #0A1B3D (primary background, headers, footer, cards)
- Royal Gold: #C9A227 (accents, buttons, icons, dividers, numbers, hover states)
- Ivory/White: #F7F5F0 (light sections, text on dark)
Optional neutral only: #1A2C52 (slightly lighter navy for card surfaces) and rgba white for borders.

Typography — use ONLY 2 fonts sitewide:
- Headings: "Playfair Display" (serif, bold, elegant, letter-spacing tight)
- Body/UI: "Inter" (400/500/600)
Never introduce a third font. Keep font sizes on a consistent scale.

Visual style:
- Luxury / prestige academic feel: dark navy hero with subtle gold gradient glow, thin gold hairline dividers, gold diamond (◆) separators between list items.
- Every card: navy surface, 1px gold border at 20% opacity, 16px radius, soft shadow, gold border brightens on hover with a slight lift (translateY -4px).
- Section headings: small gold uppercase eyebrow label + large serif white heading + thin gold underline.
- Smooth scroll-reveal animations (fade + slide up), gentle and professional — no bouncy effects.
- Fully responsive, mobile-first. Sticky navbar: transparent over hero, navy with blur after scroll.
- School logo (circular gold emblem with globe + open book + dove) placed top-left in navbar and in footer.

=== SITE STRUCTURE (multi-page with React Router) ===
Pages: Bosh sahifa (/), Maktab haqida (/maktab-haqida), Ta'lim yo'nalishlari (/talim), Ustozlar (/ustozlar), To'garaklar (/togaraklar), Xalqaro hamkorlik (/xalqaro-hamkorlik), Qabul (/qabul), Aloqa (/aloqa)

--- HOME PAGE ---
1) HERO (full screen, navy with gold radial glow):
   - Logo emblem
   - H1: "TAFAKKUR XALQARO MAKTABI"
   - Slogan in gold italic serif: "Dunyo sari ochilgan tafakkur eshigi"
   - Badge: "QABUL 2026–2027 BOSHLANDI"
   - Subtext: "1–11-sinflar uchun qabul ochiq • 100% gacha GRANT asosida ta'lim imkoniyati"
   - Two buttons: "Qabulga yozilish" (gold filled) and "Telefon: +998 78 777 77 99" (gold outline)

2) STATS BAR (gold numbers, navy background):
   - 1–11 Sinflar
   - 100% gacha Grant
   - 2 Ta'lim tili (O'zbek / Rus)
   - 10+ To'garak va klublar

3) NEGA AYNAN TAFAKKUR? (6 cards with gold line icons):
   - Milliy va xalqaro ta'lim standartlari asosidagi zamonaviy ta'lim
   - Ingliz, rus va arab tillarini ilk sinflardanoq chuqur o'rganish
   - Mantiqiy fikrlash, liderlik va mustaqil ta'lim ko'nikmalari
   - Xalqaro olimpiadalar, grantlar va nufuzli universitetlarga tayyorlov
   - Tajribali ustozlar — 25–30 yillik pedagogik stajga ega pedagoglar
   - SAT va Tibbiyot yo'nalishlari bo'yicha maxsus tayyorgarlik

4) NATIJALARIMIZ (highlight block, gold border):
   "O'quvchilarimiz Malayziya va Singapur xalqaro olimpiadalarida oltin medallarni qo'lga kiritdi."
   Plus a special offer card: "🎁 Maxsus rag'bat: 5 oy ketma-ket barcha fanlardan a'lo baholar olgan o'quvchi keyingi o'quv yilida 100% BEPUL ta'lim olish imkoniyatiga ega bo'ladi."

5) TA'LIM YO'NALISHLARI preview (5 cards + "Batafsil" link to /talim)
6) USTOZLAR preview (4 teacher cards in a row + "Barcha ustozlar" button)
7) XALQARO HAMKORLIK preview (4 university logos/name cards + link)
8) CTA banner (gold gradient on navy): "Farzandingiz kelajagiga bugundan sarmoya kiriting!" + button
9) FOOTER

--- MAKTAB HAQIDA (/maktab-haqida) ---
Mission text (rewrite elegantly in Uzbek):
"Tafakkur Xalqaro Maktabi o'quvchilarga nafaqat bilim beradi, balki ularga aniq maqsadni belgilashni, orzularni rejalarga, rejalarni esa yuksak natijalarga aylantirishni o'rgatadi. Bu yerda har bir farzand o'z kelajagini aniq tasavvur qiladi."
Three pillar cards with gold icons:
- Ustozlar — ilhom va bilim manbai
- Ota-onalar — ishonch va mehr timsoli
- O'quvchilar — har kuni o'z ustida ishlovchi shaxs
Plus a values section: Sifatli ta'lim ◆ Xalqaro standartlar ◆ Global imkoniyatlar

--- TA'LIM YO'NALISHLARI (/talim) ---
Section A — Ta'lim tillari: O'zbek sinflar, Rus sinflar
Section B — Ustuvor yo'nalishlar (5 cards):
- Matematika — mantiqiy va analitik tafakkurni rivojlantirish
- Ingliz tili — xalqaro darajadagi bilim va erkin muloqot
- IT va Dasturlash — sun'iy intellekt, robototexnika va zamonaviy texnologiyalar
- Science — fizika, kimyo va biologiya fanlarini chuqur hamda amaliy o'rganish
- Ijtimoiy-gumanitar fanlar — keng dunyoqarash va liderlik ko'nikmalari
Section C — Sertifikatlarga tayyorlov (two columns):
  Xalqaro: IELTS | SAT | Multilevel
  Milliy: Ona tili va adabiyot | Tarix | Matematika | Fizika | Kimyo | Biologiya
Section D — Qo'shimcha xorijiy tillar: Arab tili | Koreys tili | Nemis tili
Section E — Maxsus yo'nalishlar (2 large cards):
  1. SAT yo'nalishi: SAT Math & Evidence-Based Reading, IELTS tayyorlov, Critical Thinking va Academic English, grant va hujjat topshirish bo'yicha professional yo'naltirish
  2. Tibbiyot yo'nalishi: kuchli biologiya va kimyo tayyorgarligi, Medical English, xalqaro tibbiyot OTMlariga tayyorlov, 100% gacha grant imkoniyatlari

--- USTOZLAR (/ustozlar) ---
Grid of teacher cards. Each card: circular gold-bordered photo placeholder, name (serif, white), position (gold), and a small stats row (Staj / Ma'lumoti / Yutuqlari). Filter tabs on top: "Barchasi | Boshlang'ich sinf | Fan o'qituvchilari".
Teachers data (use exactly):

1. Kamilova Kamola — Ingliz tili o'qituvchisi — Staj: 18 yil — Ma'lumoti: Oliy pedagogik — Yutuqlari: IELTS va CEFR xalqaro sertifikatlari, xalqaro malaka toifasi, "Eng yaxshi kreativ ustoz 2025–2026"
2. Allabergenova Karina Shuxratovna — Rus tili va adabiyoti o'qituvchisi — Staj: 8 yil — Ma'lumoti: Filolog-pedagog, magistr — Yutuqlari: TRKI-3/C1, TRKI-4/C2, Oliy pedagogik kategoriya, A darajali milliy sertifikat, "Eng sevimli ustoz 2025–2026"
3. Ismoilov Jasurbek Ergash o'g'li — Matematika va SAT Math fani o'qituvchisi — Staj: 10 yil — Ma'lumoti: Oliy ma'lumotli — Yutuqlari: Matematika Milliy sertifikati A+ daraja, 1200+ o'quvchiga ta'lim bergan, SAT Math bo'yicha o'quvchilarining o'rtacha natijasi 700+/800 ball
4. Xakimov Sardor — IT-dasturlash va Sun'iy intellekt fani o'qituvchisi — Staj: 10 yil — Ma'lumoti: Oliy ma'lumotli — Yutuqlari: har bir darsda amaliy loyihalar, xalqaro ta'lim standartlari asosida dasturlash va AI o'qitish
5. Asadova Malohat Salomovna — 1-sinf rahbari — Staj: 31 yil — Ma'lumoti: Oliy pedagogik
6. Bibosinova Raya Amanovna — 1-sinf rahbari — Staj: 31 yil — Ma'lumoti: Oliy pedagogik
7. Yaminova Nilufar Faxriddinovna — 2-"A" sinf rahbari — Staj: 18 yil — Ma'lumoti: Oliy pedagogik
8. Yusupova Dinara Maratovna — 2-"B" sinf rahbari — Staj: 25 yil — Ma'lumoti: Pedagog-psixolog, magistr
9. Irmatova Shahnoza Sabirjanovna — 3-"B" sinf rahbari — Staj: 26 yil — Ma'lumoti: Pedagog-psixolog, magistr
10. Murodbekova Saida Jo'rabayevna — 4-"A" sinf rahbari — Staj: 24 yil — Ma'lumoti: Oliy pedagogik

--- TO'GARAKLAR (/togaraklar) ---
Intro: "Tafakkur Xalqaro Maktabida o'quvchilar dars bilan cheklanmaydi."
Tag cloud of all clubs: Futbol | Taekwondo | Gimnastika | Shaxmat | Mobilografiya | Robototexnika | Sun'iy intellekt | Xoreografiya | Zakovat | Book club
Then a schedule TABLE (navy header row with gold text, alternating row backgrounds):
| To'garak | Kunlar | Vaqti |
| Futbol | Har kuni | 16:20 – 17:00 |
| Taekwondo | Dushanba | 14:40 – 15:00 |
| Taekwondo | Chorshanba | 13:00 – 17:00 |
| Taekwondo | Juma | 14:40 – 15:00 |
| Nemis tili | Seshanba | 16:20 – 17:00 |
| Arab tili | Chorshanba | 15:30 – 16:10 |
| Koreys tili | Juma | 15:30 – 16:10 |
Make the table responsive (stacks into cards on mobile).

--- XALQARO HAMKORLIK (/xalqaro-hamkorlik) ---
Headline: "XALQARO HAMKORLIK — KATTA IMKONIYATLAR SARI QADAM!"
Text: "2026-yildan boshlab Tafakkur Xalqaro Maktabi bitiruvchilari SAT va Tibbiyot yo'nalishlari bo'yicha nufuzli xorijiy universitetlarga o'qishga kirish va 100% gacha grant yutish imkoniyatiga ega bo'ladilar."
4 partner cards (country flag emoji + name):
- London School of Business and Finance — Singapur
- Xiamen University Malaysia — Malayziya
- University of Europe for Applied Sciences — Germaniya
- Arizona State University — AQSh
Then a country list section "Bitiruvchilarimiz grant asosida hujjat topshirishi mumkin bo'lgan davlatlar": Turkiya, Xitoy, Rossiya, Avstraliya, Italiya, Janubiy Koreya, Qatar
4 benefit icons: Dunyoning yetakchi universitetlariga to'g'ridan-to'g'ri yo'l ◆ Grantlar yutish imkoniyati ◆ Universitet minimal talablariga mos portfolio ◆ Xalqaro ta'lim bilan kelajakni kengaytirish

--- QABUL (/qabul) ---
- Big banner: "QABUL 2026–2027 O'QUV YILI — 1–11 SINFLAR"
- 100% gacha grant highlight
- 4-step process timeline with gold numbered circles:
  1. Ariza qoldirish — saytdagi forma yoki telefon orqali
  2. Maktabga tashrif — bino, sinflar va sharoitlar bilan tanishish
  3. Suhbat va sinov — o'quvchining bilim darajasini aniqlash
  4. Shartnoma rasmiylashtirish — o'qishni boshlash
- APPLICATION FORM (navy card, gold-focused inputs): Ota-ona F.I.Sh., Telefon raqami, Farzand yoshi/sinfi, Ta'lim tili (select: O'zbek / Rus), Qo'shimcha izoh, submit button "Arizani yuborish". Show a success toast on submit.
- FAQ accordion (5 questions): ta'lim tillari, grant qanday beriladi, to'garaklar bepulmi, maktab manzili, qabul qachon yakunlanadi.

--- ALOQA (/aloqa) ---
Contact cards: 
- Manzil: Toshkent sh., Yashnobod tumani, Elbek ko'chasi, 5A-uy
- Mo'ljal: Zo'r TV telekanali va Temiryo'llar muzeyi yonida
- Telefon: +998 78 777 77 99 (clickable tel: link)
- Telegram / Instagram: @tafakkur_school
- Ish vaqti: Dushanba–Shanba, 08:00–18:00
Embedded map (Yandex/Google iframe) styled with a gold border. Contact form beside it.

--- FOOTER (navy, gold top border) ---
Logo + slogan, quick links column, contact column, social icons (Instagram, Telegram, Phone), bottom line: "© 2026 Tafakkur Xalqaro Maktabi. Barcha huquqlar himoyalangan."

=== TECHNICAL ===
- React + Tailwind CSS + React Router + shadcn/ui components + lucide-react icons
- Use CSS variables for the 3 brand colors so they can be changed in one place
- Use high-quality placeholder images for teacher photos and school building; keep all photo frames consistent (same aspect ratio, gold border)
- SEO: page titles and meta descriptions in Uzbek, e.g. "Tafakkur Xalqaro Maktabi — Toshkentdagi xususiy xalqaro maktab | Qabul 2026-2027"
- Add WhatsApp/Telegram floating action button in gold at bottom-right
- Performance: lazy-load images, smooth page transitions,=== IMAGE HANDLING (IMPORTANT — READ CAREFULLY) ===

I will upload only TWO real images now:

1. The school logo (circular gold emblem — globe, open book, dove)

2. One photo of the school building

All other images (teacher portraits, classroom photos, club/section photos, gallery)

will be replaced by me LATER. So build the image system to make swapping trivial:

1. CENTRALIZED IMAGE CONFIG

   Create a single file `src/config/images.ts` that exports ALL image paths in one object:

   export const IMAGES = {

     logo: "/images/logo.png",

     schoolBuilding: "/images/school-building.jpg",

     heroBackground: "/images/school-building.jpg",

     teachers: {

       kamilovaKamola: "/images/teachers/kamilova-kamola.jpg",

       allabergenovaKarina: "/images/teachers/allabergenova-karina.jpg",

       ismoilovJasurbek: "/images/teachers/ismoilov-jasurbek.jpg",

       xakimovSardor: "/images/teachers/xakimov-sardor.jpg",

       asadovaMalohat: "/images/teachers/asadova-malohat.jpg",

       bibosinovaRaya: "/images/teachers/bibosinova-raya.jpg",

       yaminovaNilufar: "/images/teachers/yaminova-nilufar.jpg",

       yusupovaDinara: "/images/teachers/yusupova-dinara.jpg",

       irmatovaShahnoza: "/images/teachers/irmatova-shahnoza.jpg",

       murodbekovaSaida: "/images/teachers/murodbekova-saida.jpg",

     },

     clubs: { futbol: "...", taekwondo: "...", arabTili: "...", nemisTili: "...", koreysTili: "..." },

     gallery: ["/images/gallery/1.jpg", "/images/gallery/2.jpg", "/images/gallery/3.jpg", ...]

   }

   NO component may hardcode an image path. Every <img> must read from IMAGES.

   This way I only edit ONE file when I replace photos.

2. REAL FILES ONLY — CRITICAL

   Put every image as a REAL image file inside `public/images/`.

   Do NOT create `.asset.json` pointer files. Do NOT reference any external CDN,

   sandbox URL, or internal asset storage — these break in production on Vercel.

   Every path must be a plain relative path starting with `/images/`.

3. PLACEHOLDERS FOR MISSING PHOTOS

   For images I have not uploaded yet, generate a self-contained SVG placeholder

   saved as a real file in `public/images/` (navy #0A1B3D background, gold #C9A227

   outline of a person icon or camera icon, and small gold text label such as

   "Ustoz rasmi" / "Foto tez orada"). Do not use random external stock photo URLs.

   The placeholder must have the SAME dimensions and aspect ratio as the final photo

   so the layout does not shift when I swap the file in.

4. FIXED ASPECT RATIOS (so replacements never break layout)

   - Teacher portraits: 3:4 vertical, rendered inside a fixed-size frame with

     `object-fit: cover` and `object-position: top center`

   - School building / hero: 16:9

   - Club cards: 4:5 vertical

   - Gallery: 1:1 square

   Always wrap images in a container with a fixed aspect-ratio class so any uploaded

   photo of any size still fits perfectly without stretching or cropping faces badly.

5. LOGO USAGE

   Use the uploaded logo in: navbar (left, height 48px desktop / 38px mobile),

   footer, hero section (centered above the H1, height ~110px), and as favicon.

   Keep the logo on navy or transparent backgrounds only — never place it on a light

   background box. Do not recolor, crop, add shadows to, or distort the logo.

6. SCHOOL BUILDING PHOTO USAGE

   Use it as the hero background with a navy overlay

   (linear-gradient from rgba(10,27,61,0.92) to rgba(10,27,61,0.75)) so the gold and

   white text stays fully readable. Also reuse it in the "Maktab haqida" page and in

   the Qabul page banner, each time with the same overlay treatment.

7. IMAGE COMPONENT

   Create one reusable `<SmartImage>` component used everywhere that handles:

   lazy loading, fade-in on load, a navy shimmer skeleton while loading, and an

   onError fallback to the SVG placeholder. All images must have descriptive Uzbek

   alt text (e.g. alt="Kamilova Kamola — ingliz tili o'qituvchisi").

8. README

   At the end, create `RASMLARNI-ALMASHTIRISH.md` in the project root, written in

   Uzbek, listing every image slot: the key name in images.ts, the exact file path,

   the required aspect ratio, and the recommended pixel size. This is my checklist

   for uploading the real photos later.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/74454e2c-bd6e-4780-a4de-2e3ef4f3b29a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
