import type { Ink } from "@/lib/data";

/** The CMYK colour bar printers run along the edge of every sheet. */
export function ColorBar({ className = "" }: { className?: string }) {
  const swatches = [
    "bg-cyan", "bg-magenta", "bg-yellow", "bg-ink",
    "bg-cyan/60", "bg-magenta/60", "bg-yellow/60", "bg-ink/60",
    "bg-cyan/25", "bg-magenta/25", "bg-yellow/25", "bg-ink/25",
  ];
  return (
    <div aria-hidden className={`flex h-2.5 w-full ${className}`}>
      {swatches.map((s, i) => (
        <span key={i} className={`flex-1 ${s}`} />
      ))}
    </div>
  );
}

/** Registration target: circle + crosshair. */
export function RegMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1">
      <circle cx="12" cy="12" r="6" />
      <path d="M12 1v22M1 12h22" />
    </svg>
  );
}

/** Crop marks at the four corners of the parent (parent must be relative). */
export function CropMarks({ className = "text-ink/40" }: { className?: string }) {
  const corner = "absolute w-5 h-5 pointer-events-none";
  return (
    <div aria-hidden className={`absolute inset-0 pointer-events-none ${className}`}>
      <span className={`${corner} top-3 left-3 border-t border-l border-current`} />
      <span className={`${corner} top-3 right-3 border-t border-r border-current`} />
      <span className={`${corner} bottom-3 left-3 border-b border-l border-current`} />
      <span className={`${corner} bottom-3 right-3 border-b border-r border-current`} />
    </div>
  );
}

/** Small mono label, like the notes printed in a sheet's margin. */
export function Slug({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-[11px] uppercase tracking-[0.18em] ${className}`}>{children}</p>
  );
}

/**
 * Three generations as three overlapping inks. Circles blend (multiply)
 * on one layer; initials sit on a separate, unblended layer so they stay legible.
 */
export function InkVenn({
  people,
  className = "w-[300px] h-[280px] sm:w-[360px] sm:h-[330px]",
}: {
  people: { initial: string; ink: Ink }[];
  className?: string;
}) {
  const pos = ["left-0 top-0", "right-0 top-0", "left-[20%] bottom-0"];
  const bg: Record<Ink, string> = { cyan: "bg-cyan", magenta: "bg-magenta", yellow: "bg-yellow" };
  const fg: Record<Ink, string> = { cyan: "text-ink", magenta: "text-paper", yellow: "text-ink" };
  return (
    <div aria-hidden className={`relative ${className}`}>
      <div className="absolute inset-0 isolate">
        {people.map((p, i) => (
          <span key={p.initial} className={`absolute ${pos[i]} w-[60%] aspect-square rounded-full ${bg[p.ink]} mix-blend-multiply`} />
        ))}
      </div>
      {people.map((p, i) => (
        <span key={p.initial} className={`absolute ${pos[i]} w-[60%] aspect-square grid place-items-center`}>
          <span className={`font-serif italic text-6xl ${fg[p.ink]} ${i === 0 ? "-translate-x-4 -translate-y-3" : i === 1 ? "translate-x-4 -translate-y-3" : "translate-y-5"}`}>
            {p.initial}
          </span>
        </span>
      ))}
    </div>
  );
}

/** Three overlapping ink dots — the brand mark. */
export function InkDots({ size = 28, blend = "multiply" }: { size?: number; blend?: "multiply" | "screen" }) {
  const d = Math.round(size * 0.58);
  const mix = blend === "multiply" ? "mix-blend-multiply" : "mix-blend-screen";
  const dots: { ink: Ink; left: number; top: number }[] = [
    { ink: "cyan", left: 0, top: 0 },
    { ink: "magenta", left: size - d, top: 0 },
    { ink: "yellow", left: (size - d) / 2, top: size - d },
  ];
  const bg: Record<Ink, string> = { cyan: "bg-cyan", magenta: "bg-magenta", yellow: "bg-yellow" };
  return (
    <span aria-hidden className="relative inline-block isolate shrink-0" style={{ width: size, height: size }}>
      {dots.map((dot) => (
        <span
          key={dot.ink}
          className={`absolute rounded-full ${bg[dot.ink]} ${mix}`}
          style={{ width: d, height: d, left: dot.left, top: dot.top }}
        />
      ))}
    </span>
  );
}
