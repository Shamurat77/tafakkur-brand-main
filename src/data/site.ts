import { IMAGES } from "@/config/images";
import type { Dict } from "@/i18n/uz";

/**
 * TILGA BOG'LIQ BO'LMAGAN MA'LUMOTLAR.
 * Barcha matnlar src/i18n/uz.ts va src/i18n/ru.ts fayllarida.
 * Bu yerda faqat raqamlar, havolalar, ikonka nomlari va rasm yo'llari saqlanadi.
 */

export const SCHOOL = {
  phone: "+998 78 777 77 99",
  phoneHref: "tel:+998787777799",
  telegram: "https://t.me/tafakkur_school",
  instagram: "https://instagram.com/tafakkur_school",
  social: "@tafakkur_school",
  mapSrc:
    "https://yandex.uz/map-widget/v1/?text=Toshkent%20Yashnobod%20Elbek%20ko%27chasi%205A&z=16",
} as const;

type NavKey = keyof Dict["nav"];

export const NAV_ITEMS: { to: string; key: NavKey }[] = [
  { to: "/", key: "home" },
  { to: "/maktab-haqida", key: "about" },
  { to: "/talim", key: "talim" },
  { to: "/ustozlar", key: "teachers" },
  { to: "/togaraklar", key: "clubs" },
  { to: "/xalqaro-hamkorlik", key: "international" },
  { to: "/qabul", key: "admission" },
  { to: "/aloqa", key: "contact" },
];

/** i18n `home.advantages` massivi bilan bir xil tartibda */
export const ADVANTAGE_ICONS = [
  "GraduationCap",
  "Languages",
  "BrainCircuit",
  "Trophy",
  "Users",
  "Stethoscope",
] as const;

/** i18n `directions` massivi bilan bir xil tartibda */
export const DIRECTION_ICONS = [
  "Sigma",
  "Globe",
  "Cpu",
  "FlaskConical",
  "Landmark",
] as const;

export type TeacherId = keyof Dict["teacherData"];

export type TeacherBase = {
  id: TeacherId;
  photo: string;
  group: "boshlangich" | "fan";
  years: number;
};

export const TEACHERS: TeacherBase[] = [
  { id: "kamilova", photo: IMAGES.teachers.kamilovaKamola, group: "fan", years: 18 },
  {
    id: "allabergenova",
    photo: IMAGES.teachers.allabergenovaKarina,
    group: "fan",
    years: 8,
  },
  { id: "ismoilov", photo: IMAGES.teachers.ismoilovJasurbek, group: "fan", years: 10 },
  { id: "xakimov", photo: IMAGES.teachers.xakimovSardor, group: "fan", years: 10 },
  {
    id: "asadova",
    photo: IMAGES.teachers.asadovaMalohat,
    group: "boshlangich",
    years: 31,
  },
  {
    id: "bibosinova",
    photo: IMAGES.teachers.bibosinovaRaya,
    group: "boshlangich",
    years: 31,
  },
  {
    id: "yaminova",
    photo: IMAGES.teachers.yaminovaNilufar,
    group: "boshlangich",
    years: 18,
  },
  {
    id: "yusupova",
    photo: IMAGES.teachers.yusupovaDinara,
    group: "boshlangich",
    years: 25,
  },
  {
    id: "irmatova",
    photo: IMAGES.teachers.irmatovaShahnoza,
    group: "boshlangich",
    years: 26,
  },
  {
    id: "murodbekova",
    photo: IMAGES.teachers.murodbekovaSaida,
    group: "boshlangich",
    years: 24,
  },
];

export type ClubKey = keyof Dict["clubNames"];
export type DayKey = keyof Dict["days"];

export const CLUB_KEYS: ClubKey[] = [
  "futbol",
  "taekwondo",
  "gimnastika",
  "shaxmat",
  "mobilografiya",
  "robototexnika",
  "ai",
  "xoreografiya",
  "zakovat",
  "bookClub",
];

export const CLUB_SCHEDULE: { club: ClubKey; day: DayKey; time: string }[] = [
  { club: "futbol", day: "everyday", time: "16:20 – 17:00" },
  { club: "taekwondo", day: "mon", time: "14:40 – 15:00" },
  { club: "taekwondo", day: "wed", time: "13:00 – 17:00" },
  { club: "taekwondo", day: "fri", time: "14:40 – 15:00" },
  { club: "nemis", day: "tue", time: "16:20 – 17:00" },
  { club: "arab", day: "wed", time: "15:30 – 16:10" },
  { club: "koreys", day: "fri", time: "15:30 – 16:10" },
];

/** i18n `international.partnerCountries` massivi bilan bir xil tartibda */
export const PARTNERS = [
  { flag: "🇸🇬", name: "London School of Business and Finance" },
  { flag: "🇲🇾", name: "Xiamen University Malaysia" },
  { flag: "🇩🇪", name: "University of Europe for Applied Sciences" },
  { flag: "🇺🇸", name: "Arizona State University" },
];
