"use client";

import Image from "next/image";
import { artPath, useTheme } from "./Theme";
import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";
import { ChevronIcon, PauseIcon, PlayIcon } from "./icons";
import { useReducedMotion } from "./useReducedMotion";
import type { SceneName } from "./living";
import { paintingShine } from "./paintingShine";

const scenes = [
  ["lake", "Lilac lake"],
  ["garden", "Garden"],
  ["library", "Library"],
] as const;

const upright = "(max-width: 560px) and (max-aspect-ratio: 3/4)";
const phoneScenes = [...scenes, ["wisteria", "Wisteria tree"]] as const;
const starry = ["starry", "Starry sky"] as const;
const shine = { starry: "mist", lake: "bubbles", garden: "petals", library: "mist", wisteria: "bubbles" } as const;

function subscribeToOrientation(update: () => void) {
  const media = window.matchMedia(upright);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function SceneFilm({ image, name, enabled, visible }: {
  image: RefObject<HTMLImageElement | null>;
  name: SceneName;
  enabled: boolean;
  visible: boolean;
}) {
  const film = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const poster = image.current;
    if (!poster || !enabled || near) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.at(-1)?.isIntersecting) setNear(true);
    }, { rootMargin: "300px" });
    observer.observe(poster);
    return () => observer.disconnect();
  }, [image, enabled, near]);

  useEffect(() => {
    const video = film.current;
    if (!video || !enabled || !visible) return;
    let cancelled = false;
    video.play().catch(() => {
      // Scrolling away can interrupt an outstanding play request.
      if (!cancelled) setFailed(true);
    });
    return () => {
      cancelled = true;
      video.pause();
    };
  }, [near, enabled, visible, failed]);

  if (!near || failed) return null;
  return (
    <video ref={film} src={`/art/film-${name}.mp4`} poster={`/art/${name}.webp`}
      muted loop playsInline preload="metadata" tabIndex={-1}
      onPlaying={event => { if (!event.currentTarget.paused) setPlaying(true); }}
      onError={() => setFailed(true)} className={playing ? "on" : undefined} />
  );
}

export function Scene() {
  const theme = useTheme();
  const [selection, setSelection] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const still = reduced || paused;
  const portrait = useSyncExternalStore(subscribeToOrientation, () => window.matchMedia(upright).matches, () => false);
  const dayScenes = portrait ? phoneScenes : scenes;
  const order = theme === "dark" ? [starry, ...dayScenes] : dayScenes;
  const current = Math.max(0, order.findIndex(([name]) => name === selection));
  const [name, title] = order[current];
  const file = name === "starry" ? (portrait ? "night-a-phone" : "night-a-ultrawide") :
    (portrait ? "phone-" + name : name);
  const src = theme && artPath(`/art/${file}.webp`, theme);
  const film = theme === "light" && !portrait && name !== "starry" && name !== "wisteria" ? name : null;
  const image = useRef<HTMLImageElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(false);
  const enabled = !still && tabVisible;
  const active = enabled && visible;

  function step(direction: number) {
    setSelection(order[(current + direction + order.length) % order.length][0]);
  }

  useEffect(() => {
    const hero = stage.current?.parentElement;
    if (!hero) return;
    const observer = new IntersectionObserver(entries => {
      setVisible(!!entries.at(-1)?.isIntersecting);
    });
    observer.observe(hero);
    const sync = () => setTabVisible(!document.hidden);
    const hide = () => setTabVisible(false);
    sync();
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pagehide", hide);
    window.addEventListener("pageshow", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pagehide", hide);
      window.removeEventListener("pageshow", sync);
    };
  }, []);

  useEffect(() => {
    const layer = stage.current;
    if (!active || !layer?.parentElement) return;
    return paintingShine(layer.parentElement, layer, shine[name]);
  }, [active, name, portrait, theme]);

  return (
    <>
      <div className="scene" data-scene={name} data-paused={still} data-initial={!theme} aria-hidden="true">
        {src && (
          <Image key={src} ref={image} src={src} alt="" width={portrait ? 612 : name === "starry" ? 2752 : 1536} height={portrait ? 1088 : 1024}
            loading="eager" fetchPriority="high" unoptimized />
        )}
        {film && !reduced && (
          <SceneFilm key={film} image={image} name={film} enabled={enabled} visible={visible} />
        )}
      </div>
      <div className="scene-shine" ref={stage} aria-hidden="true" />
      <div className="scene-controls">
        <div className="switcher" role="group" aria-label="Scene">
          <button aria-label="Previous scene" onClick={() => step(-1)}>
            <ChevronIcon className="rotate-180" />
          </button>
          <span aria-live="polite" aria-atomic="true">{theme ? title : (
            <><span className="night-option">Lilac lake</span><span className="day-option">Starry sky</span></>
          )}</span>
          <button aria-label="Next scene" onClick={() => step(1)}>
            <ChevronIcon />
          </button>
        </div>
        <button className="pause" disabled={reduced} aria-label={still ? "Play scene" : "Pause scene"}
          title={reduced ? "Reduced motion is on" : undefined} onClick={() => setPaused(!paused)}>
          {still ? <PlayIcon /> : <PauseIcon />}
        </button>
      </div>
    </>
  );
}
