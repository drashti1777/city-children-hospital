"use client";

import { useEffect, useRef } from "react";

/** Thin bar at the top that fills in the five logo-dot colours as the page is scrolled. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      el.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[250] h-1">
      <div
        ref={bar}
        className="h-full origin-left scale-x-0"
        style={{
          background:
            "linear-gradient(90deg, #e32b26, #f28c1c, #1f9a52, #8a4bbd, #2f7fcf)",
        }}
      />
    </div>
  );
}
