import { Link } from "@tanstack/react-router";
import { Instagram, Send, Phone, MapPin, Clock } from "lucide-react";
import { IMAGES } from "@/config/images";
import { NAV_ITEMS, SCHOOL } from "@/data/site";
import { useT } from "@/i18n";

export function Footer() {
  const t = useT();

  return (
    <footer className="border-t-2 border-gold/60 bg-navy px-5 pt-16 pb-8 sm:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-[1.3fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={IMAGES.logo}
              alt={t.common.logoAlt}
              className="h-14 w-14 object-contain"
              width={56}
              height={56}
              loading="lazy"
            />
            <span className="font-serif text-lg text-ivory">{t.school.name}</span>
          </div>
          <p className="mt-5 max-w-xs font-serif text-base italic text-gold">
            “{t.school.slogan}”
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={SCHOOL.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label={t.common.instagramAria}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-navy"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={SCHOOL.telegram}
              target="_blank"
              rel="noreferrer"
              aria-label={t.common.telegramChannelAria}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-navy"
            >
              <Send className="h-4 w-4" />
            </a>
            <a
              href={SCHOOL.phoneHref}
              aria-label={t.common.phoneContactAria}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-navy"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-[0.7rem] tracking-[0.28em] text-gold uppercase">
            {t.footer.quickLinks}
          </h3>
          <ul className="mt-5 space-y-2.5">
            {NAV_ITEMS.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-sm text-ivory/70 transition-colors hover:text-gold"
                >
                  {t.nav[l.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[0.7rem] tracking-[0.28em] text-gold uppercase">
            {t.footer.contact}
          </h3>
          <ul className="mt-5 space-y-4 text-sm text-ivory/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                {t.school.address}
                <br />
                <span className="text-ivory/50">{t.school.landmark}</span>
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={SCHOOL.phoneHref} className="hover:text-gold">
                {SCHOOL.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Send className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{SCHOOL.social}</span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{t.school.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 w-full max-w-6xl">
        <div className="hairline" />
        <p className="pt-6 text-center text-xs text-ivory/50">{t.footer.rights}</p>
      </div>
    </footer>
  );
}
