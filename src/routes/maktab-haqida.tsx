import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, HeartHandshake, UserRound } from "lucide-react";
import { IMAGES } from "@/config/images";
import { useT, usePageMeta } from "@/i18n";
import { Reveal } from "@/components/site/Reveal";
import {
  DiamondList,
  LuxCard,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/site/ui-bits";

const title = "Maktab haqida — Tafakkur Xalqaro Maktabi";
const description =
  "Tafakkur Xalqaro Maktabi missiyasi: o'quvchilarga bilim bilan birga maqsad qo'yish, orzularni rejaga va rejalarni natijaga aylantirishni o'rgatish.";

export const Route = createFileRoute("/maktab-haqida")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/maktab-haqida" },
    ],
    links: [{ rel: "canonical", href: "/maktab-haqida" }],
  }),
  component: About,
});

const PILLAR_ICONS = [Sparkles, HeartHandshake, UserRound] as const;

function About() {
  const t = useT();
  usePageMeta(t.meta.about.title, t.meta.about.description);

  return (
    <>
      <PageHero
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        description={t.about.description}
      />

      <Section>
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-gold/30">
            <img
              src={IMAGES.schoolBuilding}
              alt={t.about.buildingAlt}
              loading="lazy"
              width={1920}
              height={1080}
              className="aspect-[16/9] w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10,27,61,0.92) 0%, rgba(10,27,61,0.75) 100%)",
              }}
            />
            <p className="absolute right-6 bottom-6 left-6 font-serif text-lg italic text-gold sm:text-2xl">
              “{t.school.slogan}”
            </p>
          </div>
        </Reveal>
      </Section>

      <Section className="bg-navy-soft/40">
        <SectionHeading eyebrow={t.about.pillarsEyebrow} title={t.about.pillarsTitle} />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {t.about.pillars.map((p, i) => {
            const Icon = PILLAR_ICONS[i] ?? Sparkles;
            return (
              <Reveal key={p.title} delay={i * 80}>
                <LuxCard className="h-full">
                  <Icon className="h-9 w-9 text-gold" strokeWidth={1.3} />
                  <h3 className="mt-5 text-xl text-ivory">{p.title}</h3>
                  <div className="mt-4 h-px w-10 bg-gold/50" />
                  <p className="mt-4 text-sm leading-relaxed text-ivory/75">{p.text}</p>
                </LuxCard>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow={t.about.valuesEyebrow} title={t.about.valuesTitle} />
        <Reveal delay={80} className="mt-10">
          <div className="card-lux p-8">
            <DiamondList items={t.about.values} />
          </div>
        </Reveal>
      </Section>
    </>
  );
}
