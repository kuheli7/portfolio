"use client";

import Image from "next/image";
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
const filmScenes = new Set<SceneName>(["lake", "garden", "library"]);
const shine = { lake: "bubbles", garden: "petals", library: "mist", wisteria: "bubbles" } as const;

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
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const still = reduced || paused;
  const portrait = useSyncExternalStore(subscribeToOrientation, () => window.matchMedia(upright).matches, () => false);
  const order = portrait ? phoneScenes : scenes;
  const current = index < order.length ? index : 0;
  const [name, title] = order[current];
  const [wide] = scenes[current] ?? scenes[0];
  const filmed = !portrait && filmScenes.has(wide);
  const image = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(false);
  const enabled = !still && tabVisible;
  const active = enabled && visible;

  function step(direction: number) {
    setIndex((current + direction + order.length) % order.length);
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
  }, [active, name, portrait]);

  useEffect(() => {
    const picture = image.current;
    const surface = canvas.current;
    if (!active || !picture || !surface) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    async function start() {
      const layer = await import("./living").catch(() => null);
      if (!cancelled && surface && picture?.naturalWidth) dispose = layer?.living(surface, picture, wide);
    }
    if (picture.complete) start();
    else picture.addEventListener("load", start, { once: true });
    return () => {
      cancelled = true;
      picture.removeEventListener("load", start);
      dispose?.();
    };
  }, [active, wide, portrait, filmed]);

  return (
    <>
      <div className="scene" data-scene={name} data-paused={still} aria-hidden="true">
        {/* Let the browser choose before hydration. Other paintings load only on selection. */}
        <picture key={name}>
          <source media={upright} srcSet={`/art/phone-${name}.webp`} width={612} height={1088} />
          <Image ref={image} src={`/art/${wide}.webp`} alt="" width={1536} height={1024}
            loading="eager" fetchPriority="high" unoptimized />
        </picture>
        {filmed && !reduced && (
          <SceneFilm key={`film-${wide}`} image={image} name={wide} enabled={enabled} visible={visible} />
        )}
        {!portrait && !filmed && <canvas ref={canvas} width={1536} height={1024} />}
      </div>
      <div className="scene-shine" ref={stage} aria-hidden="true" />
      <div className="scene-controls">
        <div className="switcher" role="group" aria-label="Scene">
          <button aria-label="Previous scene" onClick={() => step(-1)}>
            <ChevronIcon className="rotate-180" />
          </button>
          <span aria-live="polite" aria-atomic="true">{title}</span>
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
