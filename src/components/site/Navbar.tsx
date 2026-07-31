import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { IMAGES } from "@/config/images";
import { NAV_ITEMS, SCHOOL } from "@/data/site";
import { useT } from "@/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar() {
  const t = useT();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open
          ? "border-b border-gold/20 bg-navy/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 sm:px-8 lg:flex lg:justify-between">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src={IMAGES.logo}
            alt={t.common.logoAlt}
            className="h-[38px] w-[38px] shrink-0 object-contain md:h-12 md:w-12"
            width={48}
            height={48}
          />
          <span className="min-w-0">
            <span className="block truncate font-serif text-sm font-bold tracking-tight text-ivory sm:text-base">
              {t.school.brandLine1}
            </span>
            <span className="block truncate text-[0.6rem] tracking-[0.22em] text-gold uppercase">
              {t.school.brandLine2}
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "text-gold" }}
              className="rounded-full px-3 py-2 text-[0.8rem] font-medium text-ivory/75 transition-colors hover:text-gold"
            >
              {t.nav[l.key]}
            </Link>
          ))}
          <LanguageSwitcher className="ml-2" />
          <a
            href={SCHOOL.phoneHref}
            className="ml-2 inline-flex items-center gap-2 rounded-full border border-gold/60 px-4 py-2 text-[0.8rem] font-semibold text-gold transition-colors hover:bg-gold hover:text-navy"
          >
            <Phone className="h-4 w-4" />
            {SCHOOL.phone}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-gold/15 bg-navy/95 px-5 pb-6 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col">
            {NAV_ITEMS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-gold" }}
                className="border-b border-gold/10 py-3 text-sm text-ivory/80"
              >
                {t.nav[l.key]}
              </Link>
            ))}
            <a
              href={SCHOOL.phoneHref}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-4 py-3 text-sm font-semibold text-navy"
            >
              <Phone className="h-4 w-4" />
              {SCHOOL.phone}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
