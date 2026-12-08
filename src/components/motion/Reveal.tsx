"use client";

import { useRef, type ReactNode, type ElementType } from "react";
import { useGSAP } from "@gsap/react";
import { getGsap } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Reveal each direct child with a stagger instead of the wrapper. */
  stagger?: boolean;
  delay?: number;
  direction?: "up" | "left" | "right";
};

const offsets = {
  up: { x: 0, y: 32 },
  left: { x: -72, y: 0 },
  right: { x: 72, y: 0 },
};

/** Scroll-triggered fade/slide reveal. Only animates opacity + transform. Off for reduced motion. */
export function Reveal({ children, as: Tag = "div", className, stagger, delay = 0, direction = "up" }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const { gsap } = getGsap();
      const mm = gsap.matchMedia();
      const offset = offsets[direction];
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = stagger ? Array.from(el.children) : [el];
        // Cards carry a CSS `transition` for their hover effect. While GSAP drives opacity/transform
        // that transition fights it and the card never fully appears, so switch it off during the
        // reveal and restore it afterwards (hover effects are unaffected).
        gsap.set(targets, { transition: "none" });
        gsap.from(targets, {
          opacity: 0,
          x: offset.x,
          y: offset.y,
          duration: 0.8,
          delay,
          ease: "power3.out",
          stagger: stagger ? 0.1 : 0,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onComplete: () => gsap.set(targets, { clearProps: "transition,opacity,transform" }),
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
