"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { stats } from "@/lib/data";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const duration = 1600;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="font-serif text-5xl text-gold-bright sm:text-6xl">
      {display}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="border-y border-gold/15 bg-noir-soft">
      <div className="container-luxe grid grid-cols-2 gap-px lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="px-4 py-12 text-center first:border-l-0 lg:border-l lg:border-gold/10"
          >
            <Counter value={stat.value} suffix={stat.suffix} />
            <p className="mt-3 text-[0.7rem] uppercase tracking-wide2 text-ash">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
