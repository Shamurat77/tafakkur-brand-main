import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { IMAGES } from "@/config/images";
import { useT, usePageMeta } from "@/i18n";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, Section, SectionHeading } from "@/components/site/ui-bits";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const title = "Qabul 2026–2027 — Tafakkur Xalqaro Maktabi | 1–11-sinflar";
const description =
  "Tafakkur Xalqaro Maktabiga 2026–2027 o'quv yili uchun qabul: 1–11-sinflar, 100% gacha grant, 4 bosqichli qabul jarayoni va onlayn ariza.";

export const Route = createFileRoute("/qabul")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/qabul" },
    ],
    links: [{ rel: "canonical", href: "/qabul" }],
  }),
  component: Qabul,
});

const fieldClass =
  "w-full rounded-xl border border-gold/25 bg-navy px-4 py-3 text-sm text-ivory outline-none transition-colors placeholder:text-ivory/35 focus:border-gold focus:ring-1 focus:ring-gold";

function Qabul() {
  const t = useT();
  usePageMeta(t.meta.admission.title, t.meta.admission.description);

  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const form = e.currentTarget;
    setTimeout(() => {
      setSubmitting(false);
      form.reset();
      toast.success(t.admission.toastTitle, {
        description: t.admission.toastDesc,
      });
    }, 600);
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-gold/15 px-5 pt-36 pb-16 sm:px-8 md:pt-44 md:pb-24">
        <img
          src={IMAGES.schoolBuilding}
          alt={t.admission.heroAlt}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          width={1920}
          height={1080}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,27,61,0.92) 0%, rgba(10,27,61,0.75) 100%)",
          }}
        />
        <div className="relative mx-auto w-full max-w-6xl">
          <Reveal>
            <Eyebrow>{t.admission.eyebrow}</Eyebrow>
            <h1 className="mt-4 max-w-4xl text-3xl leading-[1.08] text-ivory sm:text-5xl md:text-6xl">
              {t.admission.title}
            </h1>
            <div className="mt-6 h-px w-28 bg-gold/70" />
            <p className="mt-6 max-w-2xl text-base text-ivory/75 sm:text-lg">
              <span className="text-gold">{t.admission.descHighlight}</span>{" "}
              {t.admission.descRest}
            </p>
          </Reveal>
        </div>
      </section>

      <Section>
        <SectionHeading
          eyebrow={t.admission.stepsEyebrow}
          title={t.admission.stepsTitle}
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.admission.steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <div className="card-lux h-full p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 font-serif text-lg text-gold">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg text-ivory">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/70">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-navy-soft/40">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <SectionHeading
            eyebrow={t.admission.formEyebrow}
            title={t.admission.formTitle}
            description={t.admission.formDesc}
          />
          <Reveal delay={90}>
            <form onSubmit={onSubmit} className="card-lux space-y-4 p-6 sm:p-8">
              <div>
                <label htmlFor="parent" className="mb-2 block text-xs text-gold">
                  {t.admission.fieldParent}
                </label>
                <input
                  id="parent"
                  name="parent"
                  required
                  className={fieldClass}
                  placeholder={t.admission.phParent}
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-2 block text-xs text-gold">
                  {t.admission.fieldPhone}
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  className={fieldClass}
                  placeholder={t.admission.phPhone}
                />
              </div>
              <div>
                <label htmlFor="child" className="mb-2 block text-xs text-gold">
                  {t.admission.fieldChild}
                </label>
                <input
                  id="child"
                  name="child"
                  required
                  className={fieldClass}
                  placeholder={t.admission.phChild}
                />
              </div>
              <div>
                <label htmlFor="lang" className="mb-2 block text-xs text-gold">
                  {t.admission.fieldLang}
                </label>
                <select id="lang" name="lang" className={fieldClass}>
                  <option value="uz">{t.admission.optUz}</option>
                  <option value="ru">{t.admission.optRu}</option>
                </select>
              </div>
              <div>
                <label htmlFor="note" className="mb-2 block text-xs text-gold">
                  {t.admission.fieldNote}
                </label>
                <textarea
                  id="note"
                  name="note"
                  rows={4}
                  className={fieldClass}
                  placeholder={t.admission.phNote}
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-navy transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                {submitting ? t.admission.submitting : t.admission.submit}
              </button>
            </form>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow={t.admission.faqEyebrow} title={t.admission.faqTitle} />
        <Reveal delay={80} className="mt-10">
          <Accordion type="single" collapsible className="w-full">
            {t.admission.faq.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="border-gold/20">
                <AccordionTrigger className="text-left font-serif text-lg text-ivory hover:text-gold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-ivory/70">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </Section>
    </>
  );
}
