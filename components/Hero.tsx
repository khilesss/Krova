"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GoldParticles } from "./GoldParticles";
import { Button } from "./ui/Button";
import { fadeUp, stagger } from "@/lib/motion";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-noir-fade px-6 pb-20 pt-32 text-center"
    >
      {/* Ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[16%] h-[70vw] max-h-[760px] w-[70vw] max-w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.16),transparent_62%)] blur-2xl animate-shimmer"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-noir to-transparent"
      />

      <GoldParticles />

      <motion.div
        className="relative z-10 max-w-4xl"
        variants={stagger}
        initial={reduce ? undefined : "hidden"}
        animate={reduce ? undefined : "show"}
      >
        <motion.p variants={fadeUp} className="eyebrow mb-6">
          Maison de Chocolat · A Design Concept
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="font-serif text-[clamp(2.6rem,7vw,5.6rem)] font-semibold leading-[1.08] tracking-tight"
        >
          The Taste of <span className="gold-text">Gold</span>,
          <br className="hidden sm:block" /> Wrapped in{" "}
          <span className="gold-text">Midnight</span>.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-7 max-w-xl font-serif text-lg font-normal leading-relaxed text-ash sm:text-xl"
        >
          A fictional luxury confectionery concept where craftsmanship, design,
          and indulgence become one.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="#collections" variant="gold">
            Explore Collection
          </Button>
          <Button href="#story" variant="ghost">
            Discover the Story
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[0.62rem] uppercase tracking-wide2 text-ash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
        >
          <span>Scroll</span>
          <span className="h-11 w-px bg-gradient-to-b from-gold to-transparent" />
        </motion.div>
      )}
    </section>
  );
}
