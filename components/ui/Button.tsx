import Link from "next/link";
import { clsx } from "@/lib/clsx";

type Variant = "gold" | "ghost";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  ariaLabel?: string;
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-sm px-7 py-4 text-xs font-medium uppercase tracking-wide2 transition-all duration-500 ease-luxe";

const variants: Record<Variant, string> = {
  gold:
    "bg-gold-grad text-noir shadow-gold-sm hover:-translate-y-0.5 hover:shadow-gold",
  ghost:
    "border border-gold/20 text-cream hover:border-gold hover:text-gold hover:-translate-y-0.5",
};

export function Button({
  href,
  children,
  variant = "gold",
  className,
  ariaLabel,
}: ButtonProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={clsx(base, variants[variant], className)}
    >
      {children}
    </Link>
  );
}
