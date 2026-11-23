"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { getGsap } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  className?: string;
  /** Direction the image is uncovered from. */
  from?: "left" | "right" | "bottom";
  /** Play immediately (above the fold) instead of on scroll. */
  onLoad?: boolean;
};

const hidden = {
  left: "inset(0 100% 0 0 round 2rem)",
  right: "inset(0 0 0 100% round 2rem)",
  bottom: "inset(100% 0 0 0 round 2rem)",
};

/** Clip-path wipe with a slight inner zoom-out. Content is fully visible without JS or with reduced motion. */
export function ClipReveal({ children, className, from = "left", onLoad }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!wrap.current || !inner.current) return;
      const { gsap } = getGsap();
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = onLoad ? {} : { scrollTrigger: { trigger: wrap.current, start: "top 85%", once: true } };
        gsap.fromTo(
          wrap.current,
          { clipPath: hidden[from] },
          { clipPath: "inset(0% 0% 0% 0% round 2rem)", duration: 1.3, ease: "power3.inOut", ...st },
        );
        gsap.fromTo(inner.current, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: "power3.out", ...st });
      });
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} className={`overflow-hidden rounded-[2rem] ${className ?? ""}`}>
      <div ref={inner} className="h-full w-full">{children}</div>
    </div>
  );
}
