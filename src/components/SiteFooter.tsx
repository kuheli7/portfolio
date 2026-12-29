"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { HeartIcon } from "./icons";
import { PianoFilm, pianoName } from "./PianoFilm";

const paintings: Record<string, [name: string, width: number, height: number]> = {
  "/": ["home", 1920, 640],
  "/work": ["work", 1920, 640],
  "/designs": ["designs", 1920, 640],
  "/about": ["about", 1800, 600],
  "/contact": ["home", 1920, 640],
  "/projects/costlens": ["costlens", 1920, 640],
  "/projects/app-review-battlecard": ["battlecard", 1920, 640],
  "/projects/voicenav": ["voicenav", 1920, 640],
  "/projects/creditlens": ["creditlens", 1800, 600],
  "/projects/policy-tree-editor": ["policy-tree", 1800, 600],
};

function preloadPaintings() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return;

  let cancelled = false;
  let timer: number;
  async function preload() {
    const names = new Set(Object.values(paintings).map(([name]) => name));
    names.add("404");
    names.add(pianoName());
    for (const name of names) {
      if (cancelled) return;
      const image = new window.Image();
      image.fetchPriority = "low";
      image.src = `/art/foot-${name}.webp`;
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
  const [name, width, height] = paintings[path] ?? ["404", 1920, 640];
  // Only the initial visit is lazy, even when navigating back to the first page.
  const [firstPath, setFirstPath] = useState<string | null>(path);
  if (firstPath !== null && path !== firstPath) setFirstPath(null);
  const loading = firstPath === path ? "lazy" : "eager";
  useEffect(preloadPaintings, []);

  return (
    <footer>
      <div className="credits">
        <p className="flex items-center gap-1.5">
          Designed and built by Kuheli in Bengaluru <HeartIcon className="text-btn" />
        </p>
        <div className="flex gap-4">
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
      </div>
      {path === "/" ? <PianoFilm loading={loading} /> : (
        <Image key={name} className="ground" src={`/art/foot-${name}.webp`} width={width} height={height}
          alt="" loading={loading} unoptimized onLoad={event => event.currentTarget.classList.add("loaded")} />
      )}
    </footer>
  );
}
