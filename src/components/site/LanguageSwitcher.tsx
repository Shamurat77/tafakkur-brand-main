import { cn } from "@/lib/utils";
import { LANGS, useLanguage } from "@/i18n";

export function LanguageSwitcher({
  className,
  size = "sm",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.switchLanguage}
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border border-gold/40 p-0.5",
        className,
      )}
    >
      {LANGS.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={cn(
              "rounded-full font-semibold tracking-[0.14em] uppercase transition-colors",
              size === "sm"
                ? "px-2.5 py-1.5 text-[0.65rem]"
                : "px-4 py-2 text-[0.75rem]",
              active
                ? "bg-gold text-navy"
                : "text-ivory/65 hover:text-gold",
            )}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
