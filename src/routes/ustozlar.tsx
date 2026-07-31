import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { TEACHERS } from "@/data/site";
import { formatYears, useLanguage, usePageMeta } from "@/i18n";
import { Reveal } from "@/components/site/Reveal";
import { SmartImage } from "@/components/site/SmartImage";
import { PageHero, Section } from "@/components/site/ui-bits";
import { cn } from "@/lib/utils";

const title = "Ustozlar — Tafakkur Xalqaro Maktabi pedagoglari";
const description =
  "Tafakkur Xalqaro Maktabi ustozlari: xalqaro sertifikatlarga ega fan o'qituvchilari va 25–31 yillik stajga ega boshlang'ich sinf rahbarlari.";

export const Route = createFileRoute("/ustozlar")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/ustozlar" },
    ],
    links: [{ rel: "canonical", href: "/ustozlar" }],
  }),
  component: Ustozlar,
});

type TabId = "all" | "boshlangich" | "fan";

function Ustozlar() {
  const { t, lang } = useLanguage();
  usePageMeta(t.meta.teachers.title, t.meta.teachers.description);

  const [tab, setTab] = useState<TabId>("all");
  const list = TEACHERS.filter((teacher) => tab === "all" || teacher.group === tab);

  const tabs: { id: TabId; label: string }[] = [
    { id: "all", label: t.teachersPage.tabAll },
    { id: "boshlangich", label: t.teachersPage.tabPrimary },
    { id: "fan", label: t.teachersPage.tabSubject },
  ];

  return (
    <>
      <PageHero
        eyebrow={t.teachersPage.eyebrow}
        title={t.teachersPage.title}
        description={t.teachersPage.description}
      />

      <Section>
        <Reveal className="flex flex-wrap gap-2">
          {tabs.map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={() => setTab(x.id)}
              className={cn(
                "rounded-full border px-5 py-2.5 text-sm font-medium transition-colors",
                tab === x.id
                  ? "border-gold bg-gold text-navy"
                  : "border-gold/30 text-ivory/75 hover:border-gold/60 hover:text-gold",
              )}
            >
              {x.label}
            </button>
          ))}
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((teacher, i) => {
            const info = t.teacherData[teacher.id];
            return (
              <Reveal key={teacher.id} delay={(i % 3) * 70}>
                <article className="card-lux h-full p-6">
                  <div className="mx-auto w-40 rounded-full border-2 border-gold/60 p-1.5">
                    <SmartImage
                      src={teacher.photo}
                      alt={`${info.name} — ${info.position.toLowerCase()}`}
                      ratio="3/4"
                      className="rounded-full"
                      imgClassName="rounded-full"
                    />
                  </div>
                  <h2 className="mt-6 text-center text-lg leading-snug text-ivory">
                    {info.name}
                  </h2>
                  <p className="mt-2 text-center text-xs text-gold">{info.position}</p>
                  <div className="mt-5 h-px w-full bg-gold/20" />
                  <dl className="mt-5 space-y-3 text-xs">
                    <div className="flex gap-2">
                      <dt className="shrink-0 text-gold">{t.teachersPage.staj}</dt>
                      <dd className="text-ivory/80">{formatYears(teacher.years, lang)}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="shrink-0 text-gold">{t.teachersPage.education}</dt>
                      <dd className="text-ivory/80">{info.education}</dd>
                    </div>
                    {info.achievements && (
                      <div className="flex gap-2">
                        <dt className="shrink-0 text-gold">
                          {t.teachersPage.achievements}
                        </dt>
                        <dd className="leading-relaxed text-ivory/80">
                          {info.achievements}
                        </dd>
                      </div>
                    )}
                  </dl>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Section>
    </>
  );
}
