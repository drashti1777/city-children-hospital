/**
 * Soft, slowly drifting blobs in the five logo-dot colours. Sits above section backgrounds at very
 * low opacity so the whole page gets a gentle playful tint without hurting text contrast.
 */
const blobs = [
  { c: "bg-dot-red", pos: "left-[-8rem] top-[18%]", size: "h-80 w-80", anim: "blob-a" },
  { c: "bg-dot-orange", pos: "right-[-6rem] top-[8%]", size: "h-96 w-96", anim: "blob-b" },
  { c: "bg-dot-green", pos: "left-[6%] bottom-[-8rem]", size: "h-80 w-80", anim: "blob-b" },
  { c: "bg-dot-purple", pos: "right-[10%] bottom-[12%]", size: "h-72 w-72", anim: "blob-a" },
  { c: "bg-dot-blue", pos: "left-[42%] top-[40%]", size: "h-72 w-72", anim: "blob-b" },
];

export function Blobs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {blobs.map((b, i) => (
        <span
          key={i}
          className={`absolute rounded-full opacity-[0.09] blur-3xl ${b.c} ${b.pos} ${b.size} ${b.anim}`}
        />
      ))}
    </div>
  );
}
