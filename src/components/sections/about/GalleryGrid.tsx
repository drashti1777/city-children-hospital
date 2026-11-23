"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

type Img = { title: string; src: string };

/** Photo grid with an accessible lightbox (Esc to close, focus returns to the trigger). */
export function GalleryGrid({ images }: { images: Img[] }) {
  const [active, setActive] = useState<Img | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!active) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const close = () => {
    setActive(null);
    trigger.current?.focus();
  };

  return (
    <>
      <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
        {images.map((img) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={(e) => {
                trigger.current = e.currentTarget;
                setActive(img);
              }}
              aria-label={`View larger: ${img.title}`}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-card"
            >
              <Image src={img.src} alt={img.title} fill sizes="(min-width:768px) 33vw, 50vw" className="object-cover transition duration-500 group-hover:scale-110" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/80 to-transparent p-3 text-left text-sm font-bold text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                {img.title}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {active && (
        <div role="dialog" aria-modal="true" aria-label={active.title} className="fixed inset-0 z-[150] flex items-center justify-center bg-ink-900/85 p-4" onClick={close}>
          <button ref={closeBtn} onClick={close} aria-label="Close" className="absolute right-4 top-4 rounded-full bg-white p-2.5">
            <X aria-hidden />
          </button>
          <figure className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image src={active.src} alt={active.title} width={620} height={420} className="h-auto w-full rounded-2xl" />
            <figcaption className="mt-2 text-center font-semibold text-white">{active.title}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
