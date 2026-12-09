const ticks = Array.from({ length: 19 }, (_, i) => i * 10);

/** The Blade's range drawn to scale: 0 to 180 km, charging up once on load. */
export default function RangeRuler() {
  return (
    <div
      role="img"
      aria-label="Range: 180 kilometres on a single charge"
      className="select-none"
    >
      <div className="flex items-end justify-between gap-4">
        <p className="max-w-[16rem] text-[0.9375rem] leading-snug text-slate sm:max-w-none">
          One charge covers a 25 km daily commute for a full week.
        </p>
        <p className="ruler-end display shrink-0 text-right text-blue">
          <span className="text-[clamp(2.5rem,5vw,3.75rem)] leading-[0.8]">180</span>
          <span className="ml-1.5 text-[clamp(1.125rem,1.8vw,1.375rem)]">km</span>
        </p>
      </div>

      <div className="relative mt-3 h-2.5 overflow-hidden rounded-full bg-ice">
        <div className="ruler-fill absolute inset-0 rounded-full bg-gradient-to-r from-sky to-blue" />
      </div>

      <div className="mt-2 flex justify-between px-[1px]">
        {ticks.map((km) => {
          const major = km % 60 === 0;
          return (
            <div key={km} className="relative flex w-px flex-col items-center">
              <span className={`w-px bg-ink/40 ${major ? "h-3" : "h-1.5"}`} />
              {major && (
                <span className="absolute top-4 text-xs font-semibold tabular-nums text-slate">
                  {km}
                </span>
              )}
            </div>
          );
        })}
      </div>
      <div className="h-6" />
    </div>
  );
}
