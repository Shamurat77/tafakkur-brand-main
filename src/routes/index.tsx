import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Phone,
  GraduationCap,
  Languages,
  BrainCircuit,
  Trophy,
  Users,
  Stethoscope,
  Sigma,
  Globe,
  Cpu,
  FlaskConical,
  Landmark,
  Medal,
  Gift,
} from "lucide-react";
import { IMAGES } from "@/config/images";
import {
  ADVANTAGE_ICONS,
  DIRECTION_ICONS,
  PARTNERS,
  SCHOOL,
  TEACHERS,
} from "@/data/site";
import { useT, usePageMeta } from "@/i18n";
import { Reveal } from "@/components/site/Reveal";
import { SmartImage } from "@/components/site/SmartImage";
import { Eyebrow, LuxCard, Section, SectionHeading } from "@/components/site/ui-bits";

const ICONS = {
  GraduationCap,
  Languages,
  BrainCircuit,
  Trophy,
  Users,
  Stethoscope,
  Sigma,
  Globe,
  Cpu,
  FlaskConical,
  Landmark,
} as const;

const title =
  "Tafakkur Xalqaro Maktabi — Toshkentdagi xususiy xalqaro maktab | Qabul 2026-2027";
const description =
  "Tafakkur Xalqaro Maktabi — Toshkentdagi zamonaviy xususiy xalqaro maktab. 1–11-sinflar uchun qabul ochiq, 100% gacha grant, ingliz/rus/arab tillari, SAT va Tibbiyot yo'nalishlari.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  const t = useT();
  usePageMeta(t.meta.home.title, t.meta.home.description);

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pt-32 pb-20 sm:px-8">
        <img
          src={IMAGES.heroBackground}
          alt={t.common.buildingAlt}
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1080}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,27,61,0.92) 0%, rgba(10,27,61,0.88) 45%, rgba(10,27,61,0.75) 100%)",
          }}
        />
        <div className="gold-glow absolute inset-0" />

        <div className="relative mx-auto w-full max-w-4xl text-center">
          <Reveal>
            <img
              src={IMAGES.logo}
              alt={t.common.logoAlt}
              className="mx-auto h-[110px] w-[110px] object-contain"
              width={110}
              height={110}
            />
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-8 text-[2rem] leading-[1.06] text-ivory sm:text-5xl md:text-6xl">
              {t.school.nameUpper}
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 font-serif text-lg italic text-gold sm:text-2xl">
              “{t.school.slogan}”
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-5 py-2 text-[0.7rem] font-semibold tracking-[0.22em] text-gold uppercase">
              {t.home.heroBadge}
            </div>
          </Reveal>
          <Reveal delay={260}>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-ivory/75 sm:text-base">
              {t.home.heroSubA} <span className="text-gold">•</span> {t.home.heroSubB}
            </p>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/qabul"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy transition-transform hover:-translate-y-1 sm:w-auto"
              >
                {t.home.ctaApply} <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SCHOOL.phoneHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/60 px-7 py-3.5 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-navy sm:w-auto"
              >
                <Phone className="h-4 w-4" /> {t.common.phone}: {SCHOOL.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-gold/20 bg-navy-soft/60 px-5 py-12 sm:px-8">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-8 lg:grid-cols-4">
          {t.home.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 70} className="text-center">
              <div className="font-serif text-3xl text-gold sm:text-4xl">{s.value}</div>
              <div className="mt-2 text-xs text-ivory/70 sm:text-sm">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ADVANTAGES */}
      <Section>
        <SectionHeading
          eyebrow={t.home.advantagesEyebrow}
          title={t.home.advantagesTitle}
          description={t.home.advantagesDesc}
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.home.advantages.map((text, i) => {
            const Icon = ICONS[ADVANTAGE_ICONS[i] ?? "GraduationCap"];
            return (
              <Reveal key={text} delay={i * 60}>
                <LuxCard className="h-full">
                  <Icon className="h-8 w-8 text-gold" strokeWidth={1.4} />
                  <div className="mt-5 h-px w-10 bg-gold/50" />
                  <p className="mt-5 text-sm leading-relaxed text-ivory/85">{text}</p>
                </LuxCard>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* NATIJALAR */}
      <Section className="bg-navy-soft/40">
        <SectionHeading eyebrow={t.home.resultsEyebrow} title={t.home.resultsTitle} />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <div className="card-lux h-full border-gold/50 p-8 sm:p-10">
              <Medal className="h-10 w-10 text-gold" strokeWidth={1.3} />
              <p className="mt-6 font-serif text-xl leading-relaxed text-ivory sm:text-2xl">
                {t.home.resultsText}
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <LuxCard className="h-full">
              <div className="flex items-center gap-3">
                <Gift className="h-6 w-6 text-gold" strokeWidth={1.4} />
                <Eyebrow>{t.home.bonusEyebrow}</Eyebrow>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-ivory/85">
                {t.home.bonusTextA}
                <span className="text-gold"> {t.home.bonusHighlight} </span>
                {t.home.bonusTextB}
              </p>
            </LuxCard>
          </Reveal>
        </div>
      </Section>

      {/* TA'LIM YO'NALISHLARI */}
      <Section>
        <SectionHeading
          eyebrow={t.home.directionsEyebrow}
          title={t.home.directionsTitle}
          description={t.home.directionsDesc}
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.directions.map((d, i) => {
            const Icon = ICONS[DIRECTION_ICONS[i] ?? "Sigma"];
            return (
              <Reveal key={d.title} delay={i * 60}>
                <LuxCard className="h-full">
                  <Icon className="h-8 w-8 text-gold" strokeWidth={1.4} />
                  <h3 className="mt-5 text-xl text-ivory">{d.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/70">{d.text}</p>
                </LuxCard>
              </Reveal>
            );
          })}
          <Reveal delay={300}>
            <Link
              to="/talim"
              className="card-lux flex h-full flex-col justify-center gap-3 p-6 text-gold sm:p-7"
            >
              <span className="font-serif text-xl">{t.common.more}</span>
              <span className="inline-flex items-center gap-2 text-sm">
                {t.home.allDirections} <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </Reveal>
        </div>
      </Section>

      {/* USTOZLAR */}
      <Section className="bg-navy-soft/40">
        <SectionHeading
          eyebrow={t.home.teachersEyebrow}
          title={t.home.teachersTitle}
          description={t.home.teachersDesc}
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEACHERS.slice(0, 4).map((teacher, i) => {
            const info = t.teacherData[teacher.id];
            return (
              <Reveal key={teacher.id} delay={i * 70}>
                <LuxCard className="h-full">
                  <SmartImage
                    src={teacher.photo}
                    alt={`${info.name} — ${info.position.toLowerCase()}`}
                    ratio="3/4"
                    className="border border-gold/30"
                  />
                  <h3 className="mt-5 text-lg leading-snug text-ivory">{info.name}</h3>
                  <p className="mt-2 text-xs text-gold">{info.position}</p>
                </LuxCard>
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={120} className="mt-10 text-center">
          <Link
            to="/ustozlar"
            className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-6 py-3 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-navy"
          >
            {t.home.allTeachers} <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </Section>

      {/* XALQARO HAMKORLIK */}
      <Section>
        <SectionHeading
          eyebrow={t.home.partnersEyebrow}
          title={t.home.partnersTitle}
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PARTNERS.map((p, i) => (
            <Reveal key={p.name} delay={i * 70}>
              <LuxCard className="h-full">
                <span className="text-3xl">{p.flag}</span>
                <h3 className="mt-4 text-base leading-snug text-ivory">{p.name}</h3>
                <p className="mt-2 text-xs tracking-[0.2em] text-gold uppercase">
                  {t.international.partnerCountries[i]}
                </p>
              </LuxCard>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120} className="mt-10">
          <Link
            to="/xalqaro-hamkorlik"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline"
          >
            {t.common.readMore} <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </Section>

      {/* CTA */}
      <Section>
        <Reveal>
          <div
            className="rounded-2xl border border-gold/40 p-10 text-center sm:p-16"
            style={{
              background:
                "linear-gradient(120deg, rgba(201,162,39,0.22) 0%, rgba(26,44,82,0.9) 55%, rgba(201,162,39,0.16) 100%)",
            }}
          >
            <h2 className="mx-auto max-w-2xl text-2xl leading-tight text-ivory sm:text-4xl">
              {t.home.ctaTitle}
            </h2>
            <div className="mx-auto mt-6 h-px w-24 bg-gold/70" />
            <Link
              to="/qabul"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-navy transition-transform hover:-translate-y-1"
            >
              {t.home.ctaApply} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
