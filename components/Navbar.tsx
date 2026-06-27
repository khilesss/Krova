"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "@/lib/data";
import { Wordmark } from "./ui/Wordmark";
import { clsx } from "@/lib/clsx";
import { luxeEase } from "@/lib/motion";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ease-luxe",
        scrolled
          ? "border-gold/15 bg-noir/80 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <nav
        className="container-luxe flex items-center justify-between py-4"
        aria-label="Primary"
      >
        <Link href="#home" aria-label="Krova Sweets — home">
          <Wordmark />
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group relative text-[0.78rem] uppercase tracking-wide2 text-cream/85 transition-colors hover:text-gold"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 ease-luxe group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="#collections"
          className="hidden rounded-sm bg-gold-grad px-5 py-2.5 text-[0.72rem] font-medium uppercase tracking-wide2 text-noir shadow-gold-sm transition-transform duration-500 ease-luxe hover:-translate-y-0.5 md:inline-flex"
        >
          Shop the Concept
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] md:hidden"
        >
          <span
            className={clsx(
              "h-px w-6 bg-gold transition-transform duration-300 ease-luxe",
              open && "translate-y-[7px] rotate-45",
            )}
          />
          <span
            className={clsx(
              "h-px w-6 bg-gold transition-opacity duration-300",
              open && "opacity-0",
            )}
          />
          <span
            className={clsx(
              "h-px w-6 bg-gold transition-transform duration-300 ease-luxe",
              open && "-translate-y-[7px] -rotate-45",
            )}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: luxeEase }}
            className="overflow-hidden border-t border-gold/10 bg-noir/95 backdrop-blur-xl md:hidden"
          >
            <ul className="container-luxe flex flex-col py-2">
              {[...navLinks, { href: "#collections", label: "Shop the Concept" }].map(
                (link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block border-b border-gold/5 py-4 text-sm uppercase tracking-wide2 text-cream/90 transition-colors hover:text-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
