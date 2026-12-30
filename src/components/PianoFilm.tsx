"use client";

import { useEffect, useRef, useState } from "react";

import { ArtImage, artPath, useTheme } from "./Theme";
import { useReducedMotion } from "./useReducedMotion";

// Home's ground is Meow Hub's piano kitten: the still picture sits underneath, and the looping film is only
// mounted once the footer comes near the screen and only plays while it is on screen. Reduced motion keeps the still.
export function PianoFilm({ loading, phone }: { loading: "lazy" | "eager"; phone: boolean }) {
  const theme = useTheme();
  const reduced = useReducedMotion();
  const name = phone ? "foot-home-piano-phone" : "foot-home-piano";
  const box = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const source = near && !reduced && theme ? artPath(`/art/${name}`, theme) : null;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const nearby = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "300px" });
    const visible = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    nearby.observe(el);
    visible.observe(el);
    return () => {
      nearby.disconnect();
      visible.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = film.current;
    if (!video) return;
    if (onScreen) video.play().catch(() => {});
    else video.pause();
  }, [onScreen, source]);

  return (
    <div ref={box} className="piano-film">
      <ArtImage key={name} src={`/art/${name}.webp`} alt="" width={phone ? 1280 : 1800} height={phone ? 720 : 600}
        loading={loading} decoding="async" onLoad={event => event.currentTarget.classList.add("loaded")} />
      {source && (
        <video
          key={source}
          ref={film}
          src={`${source}.mp4`}
          poster={`${source}.webp`}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={event => event.currentTarget.classList.add("on")}
          onError={event => event.currentTarget.classList.remove("on")}
        />
      )}
    </div>
  );
}
