type Props = {
  /** Colour of the section above the wave. */
  bg: string;
  /** Colour of the section below the wave. */
  fill: string;
};

/** Curved section edge instead of a straight line. */
export function WaveDivider({ bg, fill }: Props) {
  return (
    <div aria-hidden style={{ backgroundColor: bg }} className="-mb-px leading-[0]">
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-14 lg:h-20"
      >
        <path
          fill={fill}
          d="M0 60c120 30 240 30 360 5s240-55 360-45 240 55 360 60 240-20 360-50v120H0z"
        />
      </svg>
    </div>
  );
}
