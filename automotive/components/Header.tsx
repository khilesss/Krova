"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/site";
import { cx } from "@/lib/cx";
import { Logo } from "./ui/Logo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href);

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-house",
        scrolled || open ? "border-b border-line bg-ink/85 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <nav aria-label="Primary" className="container-house flex h-20 items-center justify-between">
        <Link href="/" aria-label="KROVA AUTOMOTIVE — home" className="relative z-10">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cx(
                  "group relative py-2 text-[0.68rem] font-medium uppercase tracking-house transition-colors duration-300",
                  isActive(item.href) ? "text-paper" : "text-mist hover:text-paper",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cx(
                    "absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-500 ease-house",
                    isActive(item.href) ? "w-full" : "w-0 group-hover:w-full",
                  )}
                />
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/contact/"
          className="hidden border border-paper/20 px-5 py-2.5 text-[0.65rem] font-medium uppercase tracking-house text-paper transition-colors duration-500 hover:border-gold hover:text-gold md:inline-flex"
        >
          Private Enquiry
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative z-10 flex h-11 w-11 flex-col items-end justify-center gap-[7px] md:hidden"
        >
          <span className={cx("h-px w-7 bg-paper transition-transform duration-500 ease-house", open && "translate-y-[4px] rotate-45")} />
          <span className={cx("h-px bg-paper transition-all duration-500 ease-house", open ? "w-7 -translate-y-[4px] -rotate-45" : "w-5")} />
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 top-20 h-[calc(100dvh-5rem)] bg-ink md:hidden"
      >
        <ul className="container-house flex flex-col pt-8">
          {[...navigation, { href: "/contact/", label: "Private Enquiry" }].map((item, i) => (
            <li key={item.label} className="border-b border-line">
              <Link
                href={item.href}
                className="flex items-baseline justify-between py-6 font-display text-xl uppercase tracking-[0.12em] text-paper"
              >
                {item.label}
                <span className="text-[0.6rem] tracking-house text-fog">0{i + 1}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
