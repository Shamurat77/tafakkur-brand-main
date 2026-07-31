import { createFileRoute } from "@tanstack/react-router";
import { CLUB_KEYS, CLUB_SCHEDULE } from "@/data/site";
import { useT, usePageMeta } from "@/i18n";
import { Reveal } from "@/components/site/Reveal";
import { PageHero, Section, SectionHeading } from "@/components/site/ui-bits";

const title = "To'garaklar — Tafakkur Xalqaro Maktabi";
const description =
  "Futbol, taekwondo, shaxmat, robototexnika, sun'iy intellekt, xoreografiya va boshqa to'garaklar hamda ularning haftalik jadvali.";

export const Route = createFileRoute("/togaraklar")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/togaraklar" },
    ],
    links: [{ rel: "canonical", href: "/togaraklar" }],
  }),
  component: Togaraklar,
});

function Togaraklar() {
  const t = useT();
  usePageMeta(t.meta.clubs.title, t.meta.clubs.description);

  return (
    <>
      <PageHero
        eyebrow={t.clubsPage.eyebrow}
        title={t.clubsPage.title}
        description={t.clubsPage.description}
      />

      <Section>
        <SectionHeading eyebrow={t.clubsPage.listEyebrow} title={t.clubsPage.listTitle} />
        <Reveal delay={80} className="mt-10 flex flex-wrap gap-3">
          {CLUB_KEYS.map((key) => (
            <span
              key={key}
              className="rounded-full border border-gold/30 bg-navy-soft px-5 py-2.5 text-sm text-ivory/85 transition-colors hover:border-gold hover:text-gold"
            >
              {t.clubNames[key]}
            </span>
          ))}
        </Reveal>
      </Section>

      <Section className="bg-navy-soft/40">
        <SectionHeading
          eyebrow={t.clubsPage.scheduleEyebrow}
          title={t.clubsPage.scheduleTitle}
        />

        {/* Desktop table */}
        <Reveal
          delay={80}
          className="mt-12 hidden overflow-hidden rounded-2xl border border-gold/25 md:block"
        >
          <table className="w-full text-left text-sm">
            <thead className="bg-navy">
              <tr>
                {[t.clubsPage.colClub, t.clubsPage.colDays, t.clubsPage.colTime].map((h) => (
                  <th
                    key={h}
                    className="px-6 py-4 text-[0.7rem] tracking-[0.22em] text-gold uppercase"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CLUB_SCHEDULE.map((r, i) => (
                <tr
                  key={`${r.club}-${r.day}`}
                  className={i % 2 === 0 ? "bg-navy-soft/60" : "bg-navy/60"}
                >
                  <td className="px-6 py-4 font-medium text-ivory">{t.clubNames[r.club]}</td>
                  <td className="px-6 py-4 text-ivory/75">{t.days[r.day]}</td>
                  <td className="px-6 py-4 text-gold">{r.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* Mobile cards */}
        <div className="mt-10 grid gap-4 md:hidden">
          {CLUB_SCHEDULE.map((r, i) => (
            <Reveal key={`${r.club}-${r.day}-m`} delay={i * 50}>
              <div className="card-lux p-5">
                <h3 className="text-lg text-ivory">{t.clubNames[r.club]}</h3>
                <div className="mt-3 flex justify-between text-sm">
                  <span className="text-ivory/70">{t.days[r.day]}</span>
                  <span className="text-gold">{r.time}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
