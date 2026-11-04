"use client";

import { motion, useReducedMotion } from "framer-motion";
import { vehicles } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { CollectionCard } from "./CollectionCard";
import { stagger, viewportOnce } from "@/lib/motion";

export function Collections() {
  const reduce = useReducedMotion();

  return (
    <section id="collections" className="scroll-mt-24 py-24 sm:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="The Range"
          title="Machines of Consequence"
          intro="Five concept vehicles, each built around a single idea of motion."
        />

        <motion.div
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={stagger}
          initial={reduce ? undefined : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={viewportOnce}
        >
          {vehicles.map((item, i) => (
            <CollectionCard key={item.slug} item={item} priority={i < 3} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
