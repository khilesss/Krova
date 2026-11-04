"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Vehicle } from "@/lib/data";
import { fadeUp } from "@/lib/motion";

export function CollectionCard({
  item,
  priority = false,
}: {
  item: Vehicle;
  priority?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      variants={fadeUp}
      whileHover={reduce ? undefined : { y: -8 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-lg border border-gold/15 bg-gradient-to-b from-noir-raised to-noir-soft shadow-card transition-colors duration-500 hover:border-gold/45"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={`${item.name} — Krova Automotives concept rendering`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
        />
        {item.badge && (
          <span className="absolute left-4 top-4 rounded-sm border border-gold/30 bg-noir/70 px-3 py-1 text-[0.6rem] uppercase tracking-wide2 text-gold backdrop-blur">
            {item.badge}
          </span>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-noir/70 via-transparent to-transparent opacity-60" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-2xl font-semibold">{item.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ash">
          {item.description}
        </p>
        <div className="mt-6 flex items-center justify-between">
          <span className="font-serif text-xl text-gold-bright">
            {item.price}
          </span>
          <span className="text-[0.72rem] uppercase tracking-wide2 text-cream/80 transition-colors group-hover:text-gold">
            Configure
            <span className="ml-1 inline-block transition-transform duration-500 ease-luxe group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </div>

      {/* Soft gold glow on hover */}
      <div className="pointer-events-none absolute -inset-px rounded-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(120%_60%_at_50%_0%,rgba(212,175,55,0.12),transparent_60%)]" />
    </motion.article>
  );
}
