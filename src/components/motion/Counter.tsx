"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { getGsap } from "@/lib/gsap";

/** Counts up once on scroll. Renders the final value in the markup, so no-JS and reduced-motion users see it. */
export function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const { gsap } = getGsap();
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const obj = { n: 0 };
        gsap.to(obj, {
          n: value,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = Math.round(obj.n).toLocaleString("en-IN");
          },
        });
      });
    },
    { scope: ref },
  );

  return <span ref={ref}>{value.toLocaleString("en-IN")}</span>;
}
