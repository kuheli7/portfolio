"use client";

import { useShown } from "./useShown";

type Props = { children: React.ReactNode; side?: "top-right" | "top-left" };

// A handwritten note in pen blue, with an arrow curling down to what it's about. Writes itself once, when seen.
export function PenNote({ children, side = "top-right" }: Props) {
  const [ref, shown] = useShown<HTMLDivElement>(0.9, true);
  const flip = side === "top-left";
  return (
    <div ref={ref} className={`note note--${side}`} data-shown={shown} aria-hidden="true">
      <span className="pen">{children}</span>
      <svg viewBox="0 0 46 40" style={flip ? { transform: "scaleX(-1)" } : undefined}>
        <path d="M2 8c14-3 26 2 30 12 2.4 6 1.8 11-.6 16" />
        <path d="M25.6 30.2l5.9 6.2 4.4-7.4" />
      </svg>
    </div>
  );
}
