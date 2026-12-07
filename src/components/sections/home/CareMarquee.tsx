const words = [
  "Newborn Care",
  "NICU & PICU",
  "Vaccination",
  "24x7 Emergency",
  "Child Nutrition",
  "Allergy & Asthma",
  "Growth & Development",
  "Dental & Skin",
];
const dots = ["bg-dot-red", "bg-dot-orange", "bg-dot-green", "bg-dot-purple", "bg-dot-blue"];

/** Endless scrolling ribbon of services. The second copy is hidden from assistive tech. */
export function CareMarquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="marquee-row flex shrink-0 items-center gap-8 pr-8">
      {words.map((w, i) => (
        <li key={w} className="flex items-center gap-8 whitespace-nowrap">
          <span className="font-[family-name:var(--font-editorial)] text-lg font-semibold text-ink-900 sm:text-xl">
            {w}
          </span>
          <span className={`h-2 w-2 rounded-full ${dots[i % dots.length]}`} />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="group overflow-hidden border-y border-cream-200 bg-white py-4">
      <div className="marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
