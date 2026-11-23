"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { getGsap } from "@/lib/gsap";

/** Moves its content slightly slower than scroll. Wrapper clips; content is scaled up to avoid gaps. */
export function Parallax({ children, className, amount = 8 }: { children: ReactNode; className?: string; amount?: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!wrap.current || !inner.current) return;
      const { gsap } = getGsap();
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          inner.current,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} className={`overflow-hidden ${className ?? ""}`}>
      <div ref={inner} className="h-full w-full scale-[1.2]">{children}</div>
    </div>
  );
}
