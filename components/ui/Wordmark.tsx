import { clsx } from "@/lib/clsx";

/** Angular "K" brand mark, drawn to echo the Krova Forge logo. */
export function KMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={clsx("h-8 w-8", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="kmark-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3d27a" />
          <stop offset="55%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#a9842a" />
        </linearGradient>
      </defs>
      <path
        d="M22 12h26v30L72 12h16L56 50l34 38H72L48 60v28H22L34 50Z"
        fill="url(#kmark-gold)"
      />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={clsx("inline-flex items-center gap-3", className)}>
      <KMark />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-base font-semibold tracking-[0.3em] text-cream">
          KROVA
        </span>
        <span className="mt-1 text-[0.55rem] font-medium uppercase tracking-[0.52em] text-gold">
          Forge
        </span>
      </span>
    </span>
  );
}
