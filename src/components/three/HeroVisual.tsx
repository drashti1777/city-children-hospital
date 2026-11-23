"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function Fallback() {
  return (
    <div aria-hidden className="relative flex h-full w-full items-center justify-center bg-white">
      {/* Static fallback in the logo's shapes: orange crescent, grey ring, five dots */}
      <svg viewBox="0 0 200 200" className="h-3/4 w-3/4">
        <circle cx="100" cy="92" r="70" fill="none" stroke="#6b6b6b" strokeWidth="5" />
        <path d="M58 30a68 68 0 1 0 98 92a56 56 0 1 1-98-92z" fill="#f28c1c" />
        <g>
          <circle cx="60" cy="180" r="7" fill="#e32b26" />
          <circle cx="80" cy="186" r="7" fill="#f28c1c" />
          <circle cx="100" cy="188" r="7" fill="#1f9a52" />
          <circle cx="120" cy="186" r="7" fill="#8a4bbd" />
          <circle cx="140" cy="180" r="7" fill="#2f7fcf" />
        </g>
      </svg>
    </div>
  );
}

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children;
  }
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Mounts the WebGL scene only after idle, and only if WebGL works and motion is allowed. */
export function HeroVisual() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !hasWebGL()) return;
    const run = () => setEnabled(true);
    const hasIdle = typeof window.requestIdleCallback === "function";
    const id: number = hasIdle
      ? window.requestIdleCallback(run, { timeout: 1500 })
      : (setTimeout(run, 400) as unknown as number);
    return () => {
      if (hasIdle) window.cancelIdleCallback(id);
      else clearTimeout(id);
    };
  }, []);

  return (
    <div className="h-full w-full">
      {enabled ? (
        <Boundary>
          <HeroScene />
        </Boundary>
      ) : (
        <Fallback />
      )}
    </div>
  );
}
