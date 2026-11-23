import { LogoDots } from "./LogoDots";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
};

export function SectionHeading({ eyebrow, title, description, align = "center", as: Tag = "h2" }: Props) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`mb-3 flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-brand-700 ${align === "center" ? "justify-center" : ""}`}>
          <LogoDots />
          {eyebrow}
        </p>
      )}
      <Tag className="text-3xl font-extrabold leading-tight md:text-4xl">{title}</Tag>
      {description && <p className="mt-3 text-ink-700">{description}</p>}
    </div>
  );
}
