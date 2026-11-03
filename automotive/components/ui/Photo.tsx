import { media, type MediaKey } from "@/lib/media";
import { cx } from "@/lib/cx";

type PhotoProps = {
  slot?: MediaKey;
  src?: string;
  alt?: string;
  brief?: string;
  className?: string;
  /** Load eagerly (above-the-fold imagery). */
  priority?: boolean;
  /** Short placeholder label, e.g. "Demonstration listing". */
  placeholderLabel?: string;
  /** Hide the brief text on small placeholders. */
  compact?: boolean;
  /** Where the placeholder label sits (keep it clear of overlaid text). */
  labelAt?: "bottom" | "top";
};

/**
 * Renders licensed photography when a source exists; otherwise a
 * styled, clearly labelled placeholder (never a fake or AI image).
 */
export function Photo({
  slot,
  src,
  alt,
  brief,
  className,
  priority,
  placeholderLabel = "Photography placeholder",
  compact,
  labelAt = "bottom",
}: PhotoProps) {
  const entry = slot ? media[slot] : undefined;
  const source = src ?? entry?.src;
  const label = alt ?? entry?.alt ?? "";
  const note = brief ?? entry?.brief;

  if (source) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={source}
        alt={label}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        className={cx("h-full w-full object-cover", className)}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`${placeholderLabel}: ${label}`}
      className={cx("studio relative h-full w-full overflow-hidden", className)}
    >
      <span aria-hidden="true" className="studio-floor" />
      <span aria-hidden="true" className="studio-sweep motion-safe:animate-sweep" />
      <span
        className={cx(
          "absolute flex flex-col gap-1",
          labelAt === "top" ? "right-5 top-24 items-end text-right sm:right-8 lg:right-12" : "bottom-4 left-4 right-4",
        )}
      >
        <span className="text-[0.58rem] font-medium uppercase tracking-house text-gold/80">
          {placeholderLabel}
        </span>
        {note && !compact ? (
          <span className={cx("max-w-sm text-[0.7rem] leading-snug text-fog", labelAt === "top" && "hidden sm:block")}>{note}</span>
        ) : null}
      </span>
    </div>
  );
}
