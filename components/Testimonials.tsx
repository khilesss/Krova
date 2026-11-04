"use client";

import { motion, useReducedMotion } from "framer-motion";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function Testimonials() {
  const reduce = useReducedMotion();

  return (
    <section id="voices" className="scroll-mt-24 py-24 sm:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="From the Owners"
          title="Voices from the Driver's Seat"
          intro="Illustrative, demonstration-only testimonials written to showcase tone and layout."
        />

        <motion.div
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3"
          variants={stagger}
          initial={reduce ? undefined : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={viewportOnce}
        >
          {testimonials.map((t) => (
            <motion.figure
              key={t.name}
              variants={fadeUp}
              className="flex flex-col rounded-lg border border-gold/15 bg-gradient-to-b from-noir-raised to-noir-soft p-8"
            >
              <div
                aria-hidden="true"
                className="mb-5 tracking-[0.2em] text-gold"
              >
                ★★★★★
              </div>
              <blockquote className="flex-1 font-serif text-lg italic leading-relaxed text-cream">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6">
                <span className="block text-sm uppercase tracking-wide2 text-cream">
                  {t.name}
                </span>
                <span className="mt-1 block text-[0.7rem] uppercase tracking-wide2 text-ash">
                  {t.role}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>

        <p className="mt-8 text-center text-xs text-ash/70">
          These reviews are fictional and provided purely as placeholder content.
        </p>
      </div>
    </section>
  );
}
