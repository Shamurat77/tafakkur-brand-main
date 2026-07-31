import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { MapPin, Navigation, Phone, Send, Clock, Instagram } from "lucide-react";
import { SCHOOL } from "@/data/site";
import { useT, usePageMeta } from "@/i18n";
import { Reveal } from "@/components/site/Reveal";
import { PageHero, Section, SectionHeading } from "@/components/site/ui-bits";

const title = "Aloqa — Tafakkur Xalqaro Maktabi | Toshkent, Yashnobod";
const description =
  "Tafakkur Xalqaro Maktabi manzili: Toshkent sh., Yashnobod tumani, Elbek ko'chasi, 5A-uy. Telefon: +998 78 777 77 99. Ish vaqti: Dushanba–Shanba, 08:00–18:00.";

export const Route = createFileRoute("/aloqa")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/aloqa" },
    ],
    links: [{ rel: "canonical", href: "/aloqa" }],
  }),
  component: Aloqa,
});

const fieldClass =
  "w-full rounded-xl border border-gold/25 bg-navy px-4 py-3 text-sm text-ivory outline-none transition-colors placeholder:text-ivory/35 focus:border-gold focus:ring-1 focus:ring-gold";

function Aloqa() {
  const t = useT();
  usePageMeta(t.meta.contact.title, t.meta.contact.description);

  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const form = e.currentTarget;
    setTimeout(() => {
      setSubmitting(false);
      form.reset();
      toast.success(t.contact.toastTitle, {
        description: t.contact.toastDesc,
      });
    }, 600);
  };

  const cards = [
    { icon: MapPin, label: t.contact.labelAddress, value: t.school.address },
    { icon: Navigation, label: t.contact.labelLandmark, value: t.school.landmark },
    {
      icon: Phone,
      label: t.contact.labelPhone,
      value: SCHOOL.phone,
      href: SCHOOL.phoneHref,
    },
    {
      icon: Send,
      label: t.contact.labelTelegram,
      value: SCHOOL.social,
      href: SCHOOL.telegram,
    },
    {
      icon: Instagram,
      label: t.contact.labelInstagram,
      value: SCHOOL.social,
      href: SCHOOL.instagram,
    },
    { icon: Clock, label: t.contact.labelHours, value: t.school.hours },
  ];

  return (
    <>
      <PageHero
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        description={t.contact.description}
      />

      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.label} delay={i * 60}>
              <div className="card-lux h-full p-6">
                <c.icon className="h-7 w-7 text-gold" strokeWidth={1.4} />
                <p className="mt-5 text-[0.7rem] tracking-[0.24em] text-gold uppercase">
                  {c.label}
                </p>
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="mt-2 block text-sm text-ivory/85 hover:text-gold"
                  >
                    {c.value}
                  </a>
                ) : (
                  <p className="mt-2 text-sm leading-relaxed text-ivory/85">{c.value}</p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-navy-soft/40">
        <SectionHeading eyebrow={t.contact.mapEyebrow} title={t.contact.mapTitle} />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-gold/30">
              <iframe
                title={t.contact.mapIframeTitle}
                src={SCHOOL.mapSrc}
                loading="lazy"
                className="h-[420px] w-full border-0"
                allowFullScreen
              />
            </div>
          </Reveal>
          <Reveal delay={90}>
            <form onSubmit={onSubmit} className="card-lux space-y-4 p-6 sm:p-8">
              <div>
                <label htmlFor="name" className="mb-2 block text-xs text-gold">
                  {t.contact.fieldName}
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className={fieldClass}
                  placeholder={t.contact.phName}
                />
              </div>
              <div>
                <label htmlFor="tel" className="mb-2 block text-xs text-gold">
                  {t.contact.fieldPhone}
                </label>
                <input
                  id="tel"
                  name="tel"
                  type="tel"
                  required
                  className={fieldClass}
                  placeholder={t.contact.phPhone}
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-xs text-gold">
                  {t.contact.fieldMessage}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className={fieldClass}
                  placeholder={t.contact.phMessage}
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-navy transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                {submitting ? t.contact.submitting : t.contact.submit}
              </button>
            </form>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
