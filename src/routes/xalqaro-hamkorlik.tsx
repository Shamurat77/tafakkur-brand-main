import { createFileRoute } from "@tanstack/react-router";
import { Plane, Award, FileCheck, Globe2 } from "lucide-react";
import { PARTNERS } from "@/data/site";
import { useT, usePageMeta } from "@/i18n";
import { Reveal } from "@/components/site/Reveal";
import { LuxCard, PageHero, Section, SectionHeading } from "@/components/site/ui-bits";

const title = "Xalqaro hamkorlik — Tafakkur Xalqaro Maktabi";
const description =
  "2026-yildan boshlab bitiruvchilarimiz nufuzli xorijiy universitetlarga kirish va 100% gacha grant yutish imkoniyatiga ega bo'ladilar.";

export const Route = createFileRoute("/xalqaro-hamkorlik")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/xalqaro-hamkorlik" },
    ],
    links: [{ rel: "canonical", href: "/xalqaro-hamkorlik" }],
  }),
  component: Xalqaro,
});

const BENEFIT_ICONS = [Plane, Award, FileCheck, Globe2] as const;

function Xalqaro() {
  const t = useT();
  usePageMeta(t.meta.international.title, t.meta.international.description);

  return (
    <>
      <PageHero
        eyebrow={t.international.eyebrow}
        title={t.international.title}
        description={t.international.description}
      />

      <Section>
        <SectionHeading
          eyebrow={t.international.partnersEyebrow}
          title={t.international.partnersTitle}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
      </Section>

      <Section className="bg-navy-soft/40">
        <SectionHeading
          eyebrow={t.international.countriesEyebrow}
          title={t.international.countriesTitle}
        />
        <Reveal delay={80} className="mt-10 flex flex-wrap gap-3">
          {t.international.grantCountries.map((c) => (
            <span
              key={c}
              className="rounded-full border border-gold/30 bg-navy px-5 py-2.5 text-sm text-ivory/85"
            >
              {c}
            </span>
          ))}
        </Reveal>
      </Section>

      <Section>
        <SectionHeading
          eyebrow={t.international.benefitsEyebrow}
          title={t.international.benefitsTitle}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.international.benefits.map((text, i) => {
            const Icon = BENEFIT_ICONS[i] ?? Plane;
            return (
              <Reveal key={text} delay={i * 70}>
                <LuxCard className="h-full">
                  <Icon className="h-8 w-8 text-gold" strokeWidth={1.4} />
                  <p className="mt-5 text-sm leading-relaxed text-ivory/85">{text}</p>
                </LuxCard>
              </Reveal>
            );
          })}
        </div>
      </Section>
    </>
  );
}
