/**
 * BARCHA RASMLAR SHU YERDA BOSHQARILADI.
 * Rasmni almashtirish uchun faqat shu fayldagi yo'lni o'zgartiring
 * (yoki public/images/ ichidagi faylni bir xil nom bilan almashtiring).
 * Barcha yo'llar "/images/..." dan boshlanadigan oddiy nisbiy yo'llar bo'lishi shart.
 */
export const IMAGES = {
  logo: "/images/logo.png",
  schoolBuilding: "/images/school-building.jpg",
  heroBackground: "/images/school-building.jpg",

  placeholders: {
    teacher: "/images/placeholder-teacher.svg",
    club: "/images/placeholder-club.svg",
    gallery: "/images/placeholder-gallery.svg",
    wide: "/images/placeholder-wide.svg",
  },

  teachers: {
    kamilovaKamola: "/images/teachers/kamilova-kamola.svg",
    allabergenovaKarina: "/images/teachers/allabergenova-karina.svg",
    ismoilovJasurbek: "/images/teachers/ismoilov-jasurbek.svg",
    xakimovSardor: "/images/teachers/xakimov-sardor.svg",
    asadovaMalohat: "/images/teachers/asadova-malohat.svg",
    bibosinovaRaya: "/images/teachers/bibosinova-raya.svg",
    yaminovaNilufar: "/images/teachers/yaminova-nilufar.svg",
    yusupovaDinara: "/images/teachers/yusupova-dinara.svg",
    irmatovaShahnoza: "/images/teachers/irmatova-shahnoza.svg",
    murodbekovaSaida: "/images/teachers/murodbekova-saida.svg",
  },

  clubs: {
    futbol: "/images/clubs/futbol.svg",
    taekwondo: "/images/clubs/taekwondo.svg",
    arabTili: "/images/clubs/arab-tili.svg",
    nemisTili: "/images/clubs/nemis-tili.svg",
    koreysTili: "/images/clubs/koreys-tili.svg",
  },

  gallery: [
    "/images/gallery/1.svg",
    "/images/gallery/2.svg",
    "/images/gallery/3.svg",
    "/images/gallery/4.svg",
    "/images/gallery/5.svg",
    "/images/gallery/6.svg",
  ],
} as const;

export type TeacherImageKey = keyof typeof IMAGES.teachers;
