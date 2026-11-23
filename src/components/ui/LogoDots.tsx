/** The five coloured dots from beneath the logo emblem, as a small decorative divider. */
export function LogoDots({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`logo-dots ${className}`}>
      <span className="bg-dot-red" />
      <span className="bg-dot-orange" />
      <span className="bg-dot-green" />
      <span className="bg-dot-purple" />
      <span className="bg-dot-blue" />
    </span>
  );
}
