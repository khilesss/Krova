import Link from "next/link";
import { cx } from "@/lib/cx";

type Variant = "primary" | "outline" | "text";

const base =
  "group inline-flex items-center justify-center gap-3 text-[0.7rem] font-medium uppercase tracking-house transition-all duration-500 ease-house";

const variants: Record<Variant, string> = {
  primary:
    "bg-paper px-8 py-4 text-ink hover:bg-gold hover:text-ink focus-visible:bg-gold",
  outline:
    "border border-paper/25 px-8 py-4 text-paper hover:border-gold hover:text-gold",
  text: "text-paper hover:text-gold",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  arrow = true,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link href={href} className={cx(base, variants[variant], className)}>
      <span>{children}</span>
      {arrow ? (
        <span
          aria-hidden="true"
          className="relative block h-px w-6 bg-current transition-all duration-500 ease-house group-hover:w-9"
        >
          <span className="absolute -top-[3px] right-0 h-[7px] w-[7px] rotate-45 border-r border-t border-current" />
        </span>
      ) : null}
    </Link>
  );
}
