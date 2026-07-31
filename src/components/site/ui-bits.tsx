import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="text-[0.7rem] font-semibold tracking-[0.28em] text-gold uppercase">
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-3 text-3xl leading-tight text-ivory sm:text-4xl md:text-[2.6rem]">
        {title}
      </h2>
      <div
        className={cn(
          "mt-5 h-px w-24 bg-gold/70",
          align === "center" && "mx-auto",
        )}
      />
      {description && (
        <p className="mt-5 text-base leading-relaxed text-ivory/70">{description}</p>
      )}
    </Reveal>
  );
}

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("px-5 py-20 sm:px-8 md:py-28", className)}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function LuxCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("card-lux p-6 sm:p-7", className)}>{children}</div>;
}

export function Diamond() {
  return <span className="px-2 text-gold">◆</span>;
}

export function DiamondList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-y-2 text-ivory/80">
      {items.map((item, i) => (
        <li key={item} className="flex items-center">
          {i > 0 && <Diamond />}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <header className="gold-glow relative overflow-hidden border-b border-gold/15 px-5 pt-36 pb-16 sm:px-8 md:pt-44 md:pb-24">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 max-w-4xl text-4xl leading-[1.08] text-ivory sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <div className="mt-6 h-px w-28 bg-gold/70" />
          {description && (
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-ivory/70 sm:text-lg">
              {description}
            </p>
          )}
          {children}
        </Reveal>
      </div>
    </header>
  );
}
