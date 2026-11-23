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

/** Word-by-word reveal. Words stay in the DOM as plain text, so SEO and screen readers are unaffected. */
export function TextReveal({ text, as: Tag = "h2", className, onLoad }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const { gsap } = getGsap();
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(el.querySelectorAll("[data-w]"), {
          yPercent: 110,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.06,
          ...(onLoad
            ? { delay: 0.2 }
            : { scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <span data-w className="inline-block">{w}</span>
          {"\u00A0"}
        </span>
      ))}
    </Tag>
  );
}
