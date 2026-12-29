"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { useReducedMotion } from "./useReducedMotion";

// Home's ground is Meow Hub's piano kitten: the still picture sits underneath, and the looping film is only
// mounted once the footer comes near the screen and only plays while it is on screen. Reduced motion keeps the still.
const PHONE = "(max-width: 760px), (max-height: 480px)";

function subscribe(update: () => void) {
  const media = window.matchMedia(PHONE);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export function pianoName() {
  return window.matchMedia(PHONE).matches ? "home-piano-phone" : "home-piano";
}

export function PianoFilm({ loading }: { loading: "lazy" | "eager" }) {
  const reduced = useReducedMotion();
  const painting = useSyncExternalStore(subscribe, pianoName, () => "home-piano");
  const phone = painting === "home-piano-phone";
  const name = `foot-${painting}`;
  const box = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const nearby = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "300px" });
    const visible = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    nearby.observe(el);
    visible.observe(el);
    return () => {
      nearby.disconnect();
      visible.disconnect();
    };
  }, [reduced]);

  useEffect(() => {
    const video = film.current;
    if (!video) return;
    if (onScreen) video.play().catch(() => {});
    else video.pause();
  }, [onScreen, near, name]);

  return (
    <div ref={box} className="piano-film">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={name} src={`/art/${name}.webp`} alt="" width={phone ? 1280 : 1800} height={phone ? 720 : 600}
        loading={loading} decoding="async" onLoad={event => event.currentTarget.classList.add("loaded")} />
      {near && !reduced && (
        <video
          key={name}
          ref={film}
          src={`/art/${name}.mp4`}
          poster={`/art/${name}.webp`}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onError={() => setPlaying(false)}
          className={playing ? "on" : undefined}
        />
      )}
    </div>
  );
}
