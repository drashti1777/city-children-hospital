"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { getGsap } from "@/lib/gsap";

type Props = { className?: string; variant?: "warm" | "dots" };

/**
 * Decorative shapes in the logo palette: a crescent echoing the logo's orange "cradle" arc,
 * plus the five coloured dots from beneath the emblem. Hidden from assistive tech.
 */
export function FloatingShapes({ className = "", variant = "warm" }: Props) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const { gsap } = getGsap();
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        el.querySelectorAll<SVGElement>("[data-f]").forEach((n, i) => {
          gsap.to(n, {
            y: i % 2 ? 10 : -10,
            x: i % 2 ? -6 : 6,
            duration: 3 + i * 0.4,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        });
        gsap.from(el.querySelectorAll("[data-f]"), {
          scale: 0,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.7)",
          transformOrigin: "50% 50%",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
    },
    { scope: ref },
  );

  const dots = ["#e32b26", "#f28c1c", "#1f9a52", "#8a4bbd", "#2f7fcf"];

  return (
    <svg ref={ref} aria-hidden viewBox="0 0 320 240" className={className} fill="none">
      {variant === "warm" && (
        <>
          {/* Crescent like the logo's orange arc, and the grey ring segment beneath it */}
          <path data-f d="M70 40a90 90 0 1 0 150 98a74 74 0 1 1-150-98z" fill="#f28c1c" opacity="0.22" />
          <path data-f d="M232 72a96 96 0 0 1-60 132" stroke="#6b6b6b" strokeWidth="10" strokeLinecap="round" opacity="0.18" />
        </>
      )}
      {dots.map((c, i) => (
        <circle key={c} data-f cx={70 + i * 45} cy={i % 2 ? 214 : 200} r={variant === "dots" ? 13 : 10} fill={c} opacity="0.85" />
      ))}
    </svg>
  );
}
