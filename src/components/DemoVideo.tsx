"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "./icons";

import { useReducedMotion } from "./useReducedMotion";

type Props = {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
  preview: boolean;
};

// A short muted demo loop. It plays only while on screen, never when the visitor
// prefers reduced motion, and stays paused once the visitor pauses it.
export function DemoVideo({ src, poster, width, height, label, preview }: Props) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduced) return;
    let visible = false;
    const syncPlayback = () => {
      if (visible && !document.hidden && !pausedByUser.current) video.play().catch(() => {});
      else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio > 0;
      syncPlayback();
    }, { threshold: [0, 0.01] });
    observer.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      document.removeEventListener("visibilitychange", syncPlayback);
      observer.disconnect();
      video.pause();
    };
  }, [reduced]);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      pausedByUser.current = false;
      video.play().catch(() => {});
    } else {
      pausedByUser.current = true;
      video.pause();
    }
  }

  if (preview && reduced) {
    return <Image src={poster} alt={label} width={width} height={height} unoptimized className="block h-auto w-full" />;
  }

  return (
    <div className="group relative">
      <video
        ref={ref}
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block h-auto w-full"
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause demo" : "Play demo"}
        className={`absolute right-3 bottom-3 grid size-11 place-items-center rounded-full border border-line bg-surface text-xl text-soft shadow-sm hover:bg-lilac ${preview && playing ? "pointer-fine:opacity-0 group-hover:opacity-100 focus-visible:opacity-100" : ""}`}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
    </div>
  );
}
