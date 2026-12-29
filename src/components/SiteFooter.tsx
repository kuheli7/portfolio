"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";
import { HeartIcon } from "./icons";
import { PianoFilm } from "./PianoFilm";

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

export function SiteFooter() {
  const path = usePathname();
  const [name, width, height] = paintings[path] ?? ["404", 1920, 640];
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
      {path === "/" ? <PianoFilm /> : (
        <Image className="ground" src={`/art/foot-${name}.webp`} width={width} height={height}
          alt="" loading="lazy" unoptimized />
      )}
    </footer>
  );
}
