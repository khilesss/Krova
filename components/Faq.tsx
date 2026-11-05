"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { faqs } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { clsx } from "@/lib/clsx";
import { luxeEase } from "@/lib/motion";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-28 sm:py-36">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <span id="faq-heading">
              Answers, <span className="gold-text">before you ask</span>
            </span>
          }
          intro="The questions we hear most. Anything else — ask us directly."
        />

        <div className="mx-auto mt-14 max-w-3xl divide-y divide-gold/10 border-y border-gold/10">
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;
            return (
              <Reveal key={faq.question} delay={Math.min(i * 0.05, 0.3)}>
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span
                      className={clsx(
                        "font-serif text-lg font-medium transition-colors duration-300 sm:text-xl",
                        open ? "text-gold" : "text-cream group-hover:text-gold-light",
                      )}
                    >
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={clsx(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-full border text-sm transition-all duration-500 ease-luxe",
                        open
                          ? "rotate-45 border-gold text-gold"
                          : "border-gold/25 text-gold/60 group-hover:border-gold/60",
                      )}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: luxeEase }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 text-sm leading-relaxed text-ash sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
