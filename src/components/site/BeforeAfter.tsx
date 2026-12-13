import { useState } from "react";

export function BeforeAfter({ before, after, label, className = "" }: { before: string; after: string; label: string; className?: string }) {
  const [pos, setPos] = useState(50);
  return (
    <figure className={`relative overflow-hidden rounded-2xl bg-muted ${className}`}>
      <img src={after} alt={`${label} — after`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before} alt={`${label} — before`} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-cream shadow" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-xs font-bold text-navy shadow-lg">⇆</span>
      </div>
      <span className="eyebrow absolute left-3 top-3 rounded-full bg-navy-deep/80 px-3 py-1 text-[0.6rem] text-navy-foreground">Before</span>
      <span className="eyebrow absolute right-3 top-3 rounded-full bg-violet px-3 py-1 text-[0.6rem] text-accent-foreground">After</span>
      <input
        type="range" min={0} max={100} value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Compare before and after: ${label}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-deep/80 to-transparent p-4 pt-10 text-sm font-medium text-navy-foreground">{label}</figcaption>
    </figure>
  );
}
