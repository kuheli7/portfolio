"use client";

import { useEffect, useRef, useState } from "react";
import { useShown } from "./useShown";

type Props = { src: string; poster: string; label: string; width: number; height: number };

// Plays only while on screen; stays on its poster under reduced motion. Hover shows a pause button.
export function DemoVideo({ src, poster, label, width, height }: Props) {
  const [wrapRef, shown] = useShown<HTMLDivElement>(0.35);
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (shown && !paused && !reduced) v.play().catch(() => {});
    else v.pause();
  }, [shown, paused, reduced]);

  return (
    <div ref={wrapRef} className="frame frame--16x10 frame--hover">
      <video ref={video} muted loop playsInline preload="none" poster={poster} width={width} height={height} aria-label={label}>
        <source src={src} type="video/mp4" />
      </video>
      {!reduced && (
        <button type="button" className="media-toggle" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play demo" : "Pause demo"}>
          {paused ? (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" fill="currentColor" /></svg>
          )}
        </button>
      )}
    </div>
  );
}
