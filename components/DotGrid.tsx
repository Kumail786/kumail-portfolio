import { dotPath, pickFailures } from "@/lib/dots";

type Props = {
  cols: number;
  rows: number;
  before: number;
  after: number;
  /** How many of `after` passed before and fail now. */
  fresh: number;
  seed?: number;
  label: string;
  /** Colours for a yellow or a black background. */
  tone: "signal" | "ink";
};

/** A grid with one dot per conversation. Large red dots had to be handed to a person. */
export function DotGrid({ cols, rows, before, after, fresh, seed, label, tone }: Props) {
  const f = pickFailures(cols * rows, before, after, fresh, seed);
  const box = `0 0 ${cols * 10} ${rows * 10}`;
  const id = `dots-${tone}-${cols}`;
  const pass = tone === "signal" ? "var(--color-ink)" : "var(--color-haze)";
  const fail = tone === "signal" ? "var(--color-fail)" : "var(--color-fail-lit)";
  return (
    <div className="relative overflow-x-clip" role="img" aria-label={label}>
      <svg viewBox={box} className="block w-full" aria-hidden="true">
        <pattern id={id} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="1.9" fill={pass} />
        </pattern>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
      {(["old", "new"] as const).map((k) => (
        <svg key={k} viewBox={box} className={`${k} absolute inset-0 h-full w-full`} aria-hidden="true">
          <path
            d={dotPath(k === "old" ? f.before : f.after, cols)}
            stroke={fail}
            strokeWidth="8.4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      ))}
      <div className="sled pointer-events-none absolute -inset-y-3 inset-x-0" aria-hidden="true">
        <span className={`absolute inset-y-0 -left-px w-[3px] ${tone === "signal" ? "bg-ink" : "bg-signal"}`} />
      </div>
    </div>
  );
}
