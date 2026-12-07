import { LogoDots } from "./LogoDots";
import { TextReveal } from "@/components/motion/TextReveal";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  as: Tag = "h2",
  tone = "light",
}: Props) {
  const isDark = tone === "dark";
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p
          className={`mb-3.5 inline-flex items-center gap-3 rounded-full border px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] shadow-card ${
            align === "center" ? "mx-auto" : ""
          } ${
            isDark
              ? "border-white/15 bg-white/10 text-brand-300"
              : "border-cream-200 bg-white text-brand-700"
          }`}
        >
          <LogoDots />
          {eyebrow}
        </p>
      )}
      <TextReveal
        as={Tag}
        text={title}
        className={`text-3xl font-semibold leading-[1.12] md:text-[2.65rem] ${isDark ? "!text-white" : ""}`}
      />
      {description && (
        <p className={`mt-4 text-base leading-relaxed md:text-lg ${isDark ? "text-cream-100" : "text-ink-700"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
