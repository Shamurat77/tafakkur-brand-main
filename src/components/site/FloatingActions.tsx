import { Send, Phone } from "lucide-react";
import { SCHOOL } from "@/data/site";
import { useT } from "@/i18n";

export function FloatingActions() {
  const t = useT();

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3 sm:right-6 sm:bottom-6">
      <a
        href={SCHOOL.phoneHref}
        aria-label={t.common.callAria}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-navy-soft text-gold shadow-lg transition-transform hover:-translate-y-1"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={SCHOOL.telegram}
        target="_blank"
        rel="noreferrer"
        aria-label={t.common.telegramAria}
        className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold text-navy shadow-xl transition-transform hover:-translate-y-1"
      >
        <Send className="h-6 w-6" />
      </a>
    </div>
  );
}
