"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Particle = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
};

/**
 * Decorative floating gold particles for the hero.
 * Generated on the client only (after mount) to avoid SSR hydration
 * mismatches from random values, and fully disabled for reduced motion.
 */
export function GoldParticles({ count = 26 }: { count?: number }) {
  const reduce = useReducedMotion();
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (reduce) return;
    const next: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 4 + 1.5,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 8,
      drift: (Math.random() - 0.5) * 60,
      opacity: Math.random() * 0.5 + 0.2,
    }));
    setParticles(next);
  }, [count, reduce]);

  if (reduce) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-gold-light"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            bottom: -10,
            boxShadow: "0 0 8px rgba(243,210,122,0.8)",
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: ["0vh", "-105vh"],
            x: [0, p.drift, 0],
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
