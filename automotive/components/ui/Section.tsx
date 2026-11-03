import { cx } from "@/lib/cx";
import { Reveal } from "./Reveal";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cx("flex items-center gap-4 text-[0.65rem] font-medium uppercase tracking-house text-gold", className)}>
      <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  className,
  id,
  titleClassName,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
  id?: string;
  titleClassName?: string;
}) {
  return (
    <Reveal className={cx("max-w-3xl", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className={cx("mt-6 font-display text-[7.5vw] uppercase leading-[1.15] text-paper", titleClassName ?? "sm:text-4xl lg:text-5xl")}>
        {title}
      </h2>
      {intro ? <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">{intro}</p> : null}
    </Reveal>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line pb-16 pt-40 sm:pb-24 sm:pt-48">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_70%_0%,rgba(194,163,107,0.08),transparent_65%)]" />
      <div className="container-house relative">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-5xl font-display text-[7.2vw] uppercase leading-[1.08] text-paper sm:text-5xl lg:text-6xl xl:text-7xl">
          {title}
        </h1>
        {intro ? <p className="mt-8 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}
