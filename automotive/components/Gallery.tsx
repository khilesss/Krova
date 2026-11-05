"use client";

import { useCallback, useEffect, useState } from "react";
import type { VehicleImage } from "@/lib/types";
import { cx } from "@/lib/cx";
import { Photo } from "./ui/Photo";

const PLACEHOLDER_SHOTS = [
  "Exterior · front three-quarter",
  "Exterior · rear three-quarter",
  "Interior · cabin",
  "Detail · wheel and brakes",
  "Engine bay",
];

export function Gallery({ images, title, demo }: { images: VehicleImage[]; title: string; demo: boolean }) {
  const frames = images.length
    ? images.map((img) => ({ ...img, brief: undefined as string | undefined }))
    : PLACEHOLDER_SHOTS.map((brief) => ({ src: "", alt: `${title} — ${brief}`, brief }));
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const count = frames.length;

  const go = useCallback((delta: number) => setIndex((i) => (i + delta + count) % count), [count]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, go]);

  const label = demo ? "Demonstration · Image pending" : "Image pending";
  const current = frames[index];

  return (
    <div aria-roledescription="carousel" aria-label={`${title} photo gallery`}>
      <div className="group relative aspect-[16/10] overflow-hidden bg-ink-800">
        <button
          type="button"
          onClick={() => images.length && setLightbox(true)}
          className={cx("block h-full w-full", images.length ? "cursor-zoom-in" : "cursor-default")}
          aria-label={images.length ? "Open full-screen gallery" : undefined}
          tabIndex={images.length ? 0 : -1}
        >
          <Photo key={index} src={current.src} alt={current.alt} brief={current.brief} placeholderLabel={label} priority={index === 0} className="motion-safe:animate-pagein" />
        </button>
        {count > 1 ? (
          <>
            <GalleryArrow dir="prev" onClick={() => go(-1)} />
            <GalleryArrow dir="next" onClick={() => go(1)} />
          </>
        ) : null}
        <p className="absolute right-4 top-4 bg-ink/70 px-2.5 py-1 text-[0.6rem] tracking-wide2 text-paper backdrop-blur" aria-live="polite">
          {index + 1} / {count}
        </p>
      </div>

      {count > 1 ? (
        <ul className="mt-2 grid grid-cols-5 gap-2">
          {frames.map((f, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}: ${f.alt}`}
                aria-current={i === index}
                className={cx(
                  "block aspect-[4/3] w-full overflow-hidden border transition-all duration-300",
                  i === index ? "border-gold" : "border-transparent opacity-60 hover:opacity-100",
                )}
              >
                <Photo src={f.src} alt="" brief={f.brief} placeholderLabel={String(i + 1).padStart(2, "0")} compact />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {lightbox ? (
        <div role="dialog" aria-modal="true" aria-label={`${title} — full-screen gallery`} className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 backdrop-blur">
          <button type="button" onClick={() => setLightbox(false)} className="absolute right-6 top-6 text-sm text-mist hover:text-paper">
            Close
          </button>
          <div className="relative max-h-full w-full max-w-6xl">
            <Photo src={current.src} alt={current.alt} className="max-h-[85vh] object-contain" />
            <GalleryArrow dir="prev" onClick={() => go(-1)} />
            <GalleryArrow dir="next" onClick={() => go(1)} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function GalleryArrow({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous image" : "Next image"}
      className={cx(
        "absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center border border-paper/20 bg-ink/60 text-paper backdrop-blur transition-colors hover:border-gold hover:text-gold",
        dir === "prev" ? "left-4" : "right-4",
      )}
    >
      <span aria-hidden="true" className={cx("block h-2.5 w-2.5 border-t border-current", dir === "prev" ? "-rotate-45 border-l translate-x-0.5" : "rotate-45 border-r -translate-x-0.5")} />
    </button>
  );
}
