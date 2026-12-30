"use client";

import { ArtImage, artPath, useTheme, type Theme } from "./Theme";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { PianoFilm } from "./PianoFilm";

const PHONE = "(max-width: 760px), (max-height: 480px)";

function subscribe(update: () => void) {
  const media = window.matchMedia(PHONE);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

type Painting = [name: string, width: number, height: number];

function designsPainting(phone: boolean): Painting {
  return phone ? ["designs-phone", 960, 640] : ["designs", 1920, 640];
}

const paintings: Record<string, Painting> = {
  "/": ["home", 1920, 640],
  "/work": ["work", 1920, 640],
  "/about": ["about-river", 1248, 670],
  "/contact": ["home", 1920, 640],
  "/projects/costlens": ["costlens", 1920, 640],
  "/projects/app-review-battlecard": ["battlecard", 1920, 640],
  "/projects/voicenav": ["voicenav", 1920, 640],
  "/projects/creditlens": ["creditlens", 1800, 600],
  "/projects/policy-tree-editor": ["policy-tree", 1800, 600],
};

function preloadPaintings(theme: Theme, phone: boolean) {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return;

  let cancelled = false;
  let timer: number;
  async function preload() {
    const names = new Set(Object.values(paintings).map(([name]) => name));
    names.add("404");
    names.add(phone ? "home-piano-phone" : "home-piano");
    names.add(designsPainting(phone)[0]);
    for (const name of names) {
      if (cancelled) return;
      const image = new window.Image();
      image.fetchPriority = "low";
      image.src = artPath(`/art/foot-${name}.webp`, theme);
      await image.decode().catch(() => {});
    }
  }
  function schedule() {
    timer = window.setTimeout(preload, 1200);
  }
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
  return () => {
    cancelled = true;
    window.removeEventListener("load", schedule);
    window.clearTimeout(timer);
  };
}

export function SiteFooter() {
  const path = usePathname();
  const phone = useSyncExternalStore(subscribe, () => window.matchMedia(PHONE).matches, () => false);
  const theme = useTheme();
  // Only the initial visit is lazy, even when navigating back to the first page.
  const [firstPath, setFirstPath] = useState<string | null>(path);
  if (firstPath !== null && path !== firstPath) setFirstPath(null);
  const loading = firstPath === path ? "lazy" : "eager";
  useEffect(() => {
    if (theme) return preloadPaintings(theme, phone);
  }, [theme, phone]);

  if (path === "/games" || path.startsWith("/games/")) return null;
  const [name, width, height] = path === "/designs"
    ? designsPainting(phone)
    : paintings[path.startsWith("/builds/") ? "/work" : path] ?? ["404", 1920, 640];
  return (
    <footer>
      {path === "/" ? <PianoFilm key={theme} phone={phone} loading={loading} /> : (
        <ArtImage key={name} className="ground" src={`/art/foot-${name}.webp`} width={width} height={height}
          alt="" aria-hidden="true" loading={loading} onLoad={event => event.currentTarget.classList.add("loaded")} />
      )}
    </footer>
  );
}
