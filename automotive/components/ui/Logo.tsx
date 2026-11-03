import { cx } from "@/lib/cx";

/** The KROVA "K" mark, drawn after the brand logo. */
export function KMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" className={cx("h-7 w-7", className)}>
      <path d="M22 12h26v30L72 12h16L56 50l34 38H72L48 60v28H22L34 50Z" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-3", className)}>
      <KMark className="h-7 w-7 text-gold" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[0.95rem] tracking-[0.34em] text-paper">KROVA</span>
        <span className="mt-1.5 text-[0.5rem] font-medium uppercase tracking-[0.62em] text-mist">Automotive</span>
      </span>
    </span>
  );
}
