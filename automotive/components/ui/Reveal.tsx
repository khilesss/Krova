"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "article";
};

/**
 * Fades content up as it enters the viewport. Content is visible by
 * default without JavaScript; reduced-motion users get no movement.
 */
export function Reveal({ children, className, delay = 0, as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) return; // already on screen
    setState("hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as any}
      style={state === "shown" ? { transitionDelay: `${delay}s` } : undefined}
      className={cx(
        "transition-all duration-[1100ms] ease-house",
        state === "hidden" && "translate-y-8 opacity-0",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
