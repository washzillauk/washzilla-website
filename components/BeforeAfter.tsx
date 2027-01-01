"use client";

import Image from "next/image";
import { useState } from "react";

// Drag (or use the arrow keys) to move the divider: "before" shows left of it, "after" right of it.
// beforeFit / afterFit nudge a photo so the two shots line up.
type Props = { title: string; before: string; after: string; labels: [string, string]; beforeFit?: string; afterFit?: string };

const img = "pointer-events-none absolute inset-0 h-full w-full origin-top-left object-cover";
const tag = "pointer-events-none absolute top-2 bg-ink/80 px-2 py-1 font-display text-lg uppercase";

export default function BeforeAfter({ title, before, after, labels, beforeFit, afterFit }: Props) {
  const [at, setAt] = useState(50);
  return (
    <div className="relative aspect-[3/4] select-none overflow-hidden border-2 border-border focus-within:border-primary">
      <Image sizes="(min-width: 768px) 50vw, 100vw" src={`/media/${after}`} alt={`${title}: ${labels[1].toLowerCase()}`} width="1200" height="1600" loading="lazy" className={img} style={{ transform: afterFit }} />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}>
        <Image sizes="(min-width: 768px) 50vw, 100vw" src={`/media/${before}`} alt={`${title}: ${labels[0].toLowerCase()}`} width="1200" height="1600" loading="lazy" className={img} style={{ transform: beforeFit }} />
      </div>
      <span className={`${tag} left-2`}>{labels[0]}</span>
      <span className={`${tag} right-2`}>{labels[1]}</span>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-accent" style={{ left: `${at}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent font-bold text-accent-foreground">◀▶</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={at}
        onChange={(e) => setAt(Number(e.currentTarget.value))}
        aria-label={`${title}: slide to compare ${labels[0].toLowerCase()} and ${labels[1].toLowerCase()}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
