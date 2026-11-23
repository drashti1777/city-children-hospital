"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

export type GalleryPhoto = { src: string; title: string };

/** Photo grid with hover reveal, plus a keyboard-friendly lightbox (Esc, ←, →). */
export function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  const open = (i: number, btn: HTMLButtonElement) => {
    opener.current = btn;
    setIndex(i);
  };
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length],
  );

  // Show/hide the native <dialog>; it traps focus and handles Esc.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) {
      d.close();
      opener.current?.focus();
    }
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const current = index === null ? null : photos[index];

  return (
    <>
      <Reveal stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={(e) => open(i, e.currentTarget)}
            aria-label={`Open photo: ${p.title}`}
            className="group relative block aspect-[4/3] overflow-hidden rounded-3xl bg-cream-100 text-left shadow-card ring-1 ring-cream-200 transition duration-500 hover:-translate-y-1 hover:shadow-soft focus-visible:-translate-y-1"
          >
            <Image
              src={p.src}
              alt={p.title}
              fill
              sizes="(min-width:1024px) 31vw, (min-width:640px) 47vw, 100vw"
              className="object-cover transition duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none"
            />
            {/* Darkening gradient grows on hover so the caption stays readable */}
            <span
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-ink-900/75 via-ink-900/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100"
            />
            {/* Expand icon pops in on hover */}
            <span
              aria-hidden
              className="absolute right-4 top-4 flex h-10 w-10 scale-50 items-center justify-center rounded-full bg-white/90 text-brand-700 opacity-0 shadow-card transition duration-500 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
            >
              <Expand className="h-5 w-5" />
            </span>
            <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5">
              <span aria-hidden className="h-0.5 w-6 rounded-full bg-brand-400 transition-all duration-500 group-hover:w-10" />
              <span className="font-display text-lg font-extrabold uppercase tracking-wide text-white transition-transform duration-500 group-hover:translate-x-1">
                {p.title}
              </span>
            </span>
          </button>
        ))}
      </Reveal>

      <dialog
        ref={dialog}
        onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={current ? current.title : "Photo"}
        className="m-auto h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-ink-900/90 backdrop:backdrop-blur-sm"
      >
        {current && index !== null && (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-8" onClick={(e) => e.target === e.currentTarget && close()}>
            <figure key={current.src} className="w-full max-w-5xl animate-[gallery-zoom-in_0.45s_ease-out] motion-reduce:animate-none">
              <div className="relative aspect-[4/3] max-h-[78vh] w-full overflow-hidden rounded-3xl bg-ink-900 shadow-soft">
                <Image src={current.src} alt={current.title} fill sizes="(min-width:1024px) 1024px, 100vw" className="object-contain" priority />
              </div>
              <figcaption className="mt-4 flex items-center justify-between gap-4 text-white">
                <span className="font-display text-xl font-extrabold uppercase tracking-wide">{current.title}</span>
                <span className="text-sm text-ink-100">
                  {index + 1} / {photos.length}
                </span>
              </figcaption>
            </figure>

            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:rotate-90 hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:-translate-x-0.5 hover:bg-brand-600 sm:left-6"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:translate-x-0.5 hover:bg-brand-600 sm:right-6"
            >
              <ChevronRight className="h-7 w-7" />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
