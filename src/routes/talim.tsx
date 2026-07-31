import { createFileRoute } from "@tanstack/react-router";
import {
  Sigma,
  Globe,
  Cpu,
  FlaskConical,
  Landmark,
  BookOpen,
  Award,
  Stethoscope,
  Languages,
} from "lucide-react";
import { DIRECTION_ICONS } from "@/data/site";
import { useT, usePageMeta } from "@/i18n";
import { Reveal } from "@/components/site/Reveal";
import {
  Eyebrow,
  LuxCard,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/site/ui-bits";

const ICONS = { Sigma, Globe, Cpu, FlaskConical, Landmark } as const;

const title = "Ta'lim yo'nalishlari — Tafakkur Xalqaro Maktabi";
const description =
  "O'zbek va rus sinflari, matematika, ingliz tili, IT va sun'iy intellekt, Science, IELTS/SAT/Multilevel tayyorlov hamda SAT va Tibbiyot maxsus yo'nalishlari.";

export const Route = createFileRoute("/talim")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/talim" },
    ],
    links: [{ rel: "canonical", href: "/talim" }],
  }),
  component: Talim,
});

function Chip({ children }: { children: string }) {
  return (
    <span className="rounded-full border border-gold/30 bg-navy px-4 py-2 text-sm text-ivory/85">
      {children}
    </span>
  );
}

function Talim() {
  const t = useT();
  usePageMeta(t.meta.talim.title, t.meta.talim.description);

  return (
    <>
      <PageHero
        eyebrow={t.talim.eyebrow}
        title={t.talim.title}
        description={t.talim.description}
      />

      <Section>
        <SectionHeading eyebrow={t.talim.sectionA} title={t.talim.languagesTitle} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {t.talim.languages.map((x, i) => (
            <Reveal key={x.title} delay={i * 80}>
              <LuxCard className="h-full">
                <Languages className="h-8 w-8 text-gold" strokeWidth={1.4} />
                <h3 className="mt-5 text-xl text-ivory">{x.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/70">{x.text}</p>
              </LuxCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-navy-soft/40">
        <SectionHeading eyebrow={t.talim.sectionB} title={t.talim.directionsTitle} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow={t.talim.sectionC} title={t.talim.certificatesTitle} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal>
            <LuxCard className="h-full">
              <Eyebrow>{t.talim.international}</Eyebrow>
              <div className="mt-5 flex flex-wrap gap-3">
                {["IELTS", "SAT", "Multilevel"].map((x) => (
                  <Chip key={x}>{x}</Chip>
                ))}
              </div>
            </LuxCard>
          </Reveal>
          <Reveal delay={90}>
            <LuxCard className="h-full">
              <Eyebrow>{t.talim.national}</Eyebrow>
              <div className="mt-5 flex flex-wrap gap-3">
                {t.talim.nationalSubjects.map((x) => (
                  <Chip key={x}>{x}</Chip>
                ))}
              </div>
            </LuxCard>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-navy-soft/40">
        <SectionHeading eyebrow={t.talim.sectionD} title={t.talim.extraLanguagesTitle} />
        <Reveal delay={80} className="mt-10">
          <div className="card-lux flex flex-wrap gap-3 p-8">
            {t.talim.extraLanguages.map((x) => (
              <Chip key={x}>{x}</Chip>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section>
        <SectionHeading eyebrow={t.talim.sectionE} title={t.talim.specialTitle} />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card-lux h-full border-gold/40 p-8 sm:p-10">
              <Award className="h-9 w-9 text-gold" strokeWidth={1.3} />
              <h3 className="mt-6 text-2xl text-ivory">{t.talim.satTitle}</h3>
              <ul className="mt-6 space-y-3 text-sm text-ivory/80">
                {t.talim.satItems.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span className="text-gold">◆</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="card-lux h-full border-gold/40 p-8 sm:p-10">
              <Stethoscope className="h-9 w-9 text-gold" strokeWidth={1.3} />
              <h3 className="mt-6 text-2xl text-ivory">{t.talim.medTitle}</h3>
              <ul className="mt-6 space-y-3 text-sm text-ivory/80">
                {t.talim.medItems.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span className="text-gold">◆</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <Reveal delay={160} className="mt-10">
          <p className="flex items-center gap-3 text-sm text-ivory/60">
            <BookOpen className="h-4 w-4 shrink-0 text-gold" />
            {t.talim.note}
          </p>
        </Reveal>
      </Section>
    </>
  );
}
