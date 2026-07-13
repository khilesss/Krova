"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Button } from "./ui/Button";
import { fadeUp, stagger, luxeEase } from "@/lib/motion";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-noir"
    >
      {/* Ambient gold glow + hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-noir-fade"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(212,175,55,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.05) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 90% 70% at 50% 30%, black, transparent)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 50% 30%, black, transparent)",
        }}
      />

      <motion.div
        className="container-luxe relative z-10 py-36 text-center"
        variants={reduce ? undefined : stagger}
        initial={reduce ? undefined : "hidden"}
        animate={reduce ? undefined : "show"}
      >
        <motion.p
          variants={reduce ? undefined : fadeUp}
          className="eyebrow mb-6"
        >
          Web Design · AI Automation · Branding · Growth
        </motion.p>

        <motion.h1
          variants={reduce ? undefined : fadeUp}
          className="mx-auto max-w-4xl font-serif text-5xl font-semibold leading-[1.08] text-cream sm:text-6xl lg:text-7xl"
        >
          Digital craft for brands
          <br className="hidden sm:block" /> that{" "}
          <span className="gold-text">refuse to blend&nbsp;in</span>
        </motion.h1>

        <motion.p
          variants={reduce ? undefined : fadeUp}
          className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-ash sm:text-lg"
        >
          Krova Forge is a luxury web design and AI automation agency. We build
          websites, brands, and growth systems for businesses that compete on
          quality — and want it to show.
        </motion.p>

        <motion.div
          variants={reduce ? undefined : fadeUp}
          className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button href="#contact">Start a Project</Button>
          <Button href="#work" variant="ghost">
            Explore Our Work
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1, ease: luxeEase }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="h-12 w-px overflow-hidden bg-gold/15">
            <motion.div
              className="h-4 w-px bg-gold"
              animate={{ y: [0, 48] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </motion.div>
      )}
    </section>
  );
}
