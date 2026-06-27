import { Reveal } from "./Reveal";
import { clsx } from "@/lib/clsx";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  align?: "center" | "left";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={clsx(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="font-serif text-4xl font-semibold leading-tight sm:text-5xl">
        {title}
      </h2>
      {intro ? (
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ash">
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
