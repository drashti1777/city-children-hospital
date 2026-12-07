"use client";

import { useRef, type ElementType } from "react";
import { useGSAP } from "@gsap/react";
import { getGsap } from "@/lib/gsap";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Play on load (hero) instead of on scroll. */
  onLoad?: boolean;
};

/**
 * Letter-by-letter blur-in reveal (Framer style). Text stays in the DOM as plain text, and the
 * aria-label keeps it readable for screen readers. Only opacity, blur and transform are animated.
 */
export function TextReveal({ text, as: Tag = "h2", className, onLoad }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const { gsap } = getGsap();
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(el.querySelectorAll("[data-c]"), {
          opacity: 0,
          y: 18,
          filter: "blur(10px)",
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.025,
          ...(onLoad
            ? { delay: 0.2 }
            : { scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((word, wi, arr) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
          {Array.from(word).map((ch, ci) => (
            <span key={ci} data-c className="inline-block will-change-[filter,transform,opacity]">
              {ch}
            </span>
          ))}
          {wi < arr.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </Tag>
  );
}
