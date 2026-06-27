import { clsx } from "@/lib/clsx";

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={clsx("inline-flex items-center gap-3", className)}>
      <span className="grid h-9 w-9 place-items-center rounded-full border border-gold font-serif text-lg font-bold text-gold">
        K
      </span>
      <span className="font-serif text-lg font-semibold tracking-[0.34em] text-cream">
        KROVA
      </span>
    </span>
  );
}
