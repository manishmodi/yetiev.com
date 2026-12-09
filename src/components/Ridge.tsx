/**
 * A Himalayan ridge line. Sits at the top edge of a coloured band and
 * rises out of it into the section above. Colour comes from `currentColor`.
 */
export default function Ridge({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-full block h-[clamp(2.5rem,7vw,7rem)] w-full translate-y-px ${className}`}
    >
      <path
        fill="currentColor"
        d="M0 120V88l70-22 48 14 92-52 44 26 58-34 96 62 72-30 54 18 110-74 62 40 40-18 118 70 86-44 60 22 96-58 78 50 52-20 104 46 100-30v64Z"
      />
    </svg>
  );
}
