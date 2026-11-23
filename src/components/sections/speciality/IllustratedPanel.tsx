import { Icon } from "@/components/ui/Icon";
import { FloatingShapes } from "@/components/motion/FloatingShapes";

/** Illustration used when the hospital has no relevant photograph for a department. */
export function IllustratedPanel({ icon }: { icon: string }) {
  return (
    <div
      aria-hidden
      className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-100 via-white to-leaf-100 shadow-soft"
    >
      <FloatingShapes className="absolute inset-0 h-full w-full opacity-80" variant="dots" />
      <span className="relative flex h-28 w-28 items-center justify-center rounded-full bg-white/90 text-brand-600 shadow-soft">
        <Icon name={icon} className="h-14 w-14" />
      </span>
    </div>
  );
}
