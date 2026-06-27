"use client";

import { motion, useReducedMotion } from "framer-motion";
import { experiences } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function Experience() {
  const reduce = useReducedMotion();

  return (
    <section id="experience" className="scroll-mt-24 py-24 sm:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="The Experience"
          title="Considered at Every Touch"
          intro="Four pillars define the imagined Krova ritual — from the atelier to the unboxing."
        />

        <motion.ul
          className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-gold/15 bg-gold/10 sm:grid-cols-2 lg:grid-cols-4"
          variants={stagger}
          initial={reduce ? undefined : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={viewportOnce}
        >
          {experiences.map((item) => (
            <motion.li
              key={item.index}
              variants={fadeUp}
              className="group relative bg-noir-soft p-8 transition-colors duration-500 hover:bg-noir-raised"
            >
              <span className="font-serif text-3xl text-gold/50 transition-colors duration-500 group-hover:text-gold">
                {item.index}
              </span>
              <h3 className="mt-5 font-serif text-xl font-semibold">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ash">
                {item.description}
              </p>
              <span className="mt-6 block h-px w-10 bg-gold/40 transition-all duration-500 ease-luxe group-hover:w-20" />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
