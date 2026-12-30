"use client";

import { ArtImage, artPath, chooseTheme, useTheme } from "./Theme";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { GameIcon, HomeIcon, MailIcon, MoonIcon, SunIcon, PenIcon, PersonIcon, WorkIcon } from "./icons";
import { useReducedMotion } from "./useReducedMotion";

const sections = [
  { href: "/", label: "Home", Icon: HomeIcon, pose: "starhug", nook: "books" },
  { href: "/work", label: "Work", Icon: WorkIcon, pose: "hello", nook: "nook-hackathons" },
  { href: "/designs", label: "Designs", Icon: PenIcon, pose: "flower", nook: "nook-progress" },
  { href: "/games", label: "Games", Icon: GameIcon, pose: "reach", nook: "books" },
  { href: "/about", label: "About", Icon: PersonIcon, pose: "read", nook: "satchel" },
  { href: "/contact", label: "Contact", Icon: MailIcon, pose: "heart", nook: "nook-placements" },
];

function RailArt({ name, className, width, height }: {
  name: string;
  className: string;
  width: number;
  height: number;
}) {
  const theme = useTheme();
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(name);
  if (reduced && shown !== name) setShown(name);
  const fading = !reduced && shown !== name;

  useEffect(() => {
    if (!theme || !fading) return;
    const next = new window.Image();
    next.src = artPath(`/art/${name}.webp`, theme);
    let cancelled = false;
    // Wait for both the fade and the next picture. A newer route wins.
    const timer = window.setTimeout(async () => {
      await next.decode().catch(() => {});
      if (!cancelled) setShown(name);
    }, 160);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [name, fading, theme]);

  return (
    <ArtImage className={className} src={`/art/${shown}.webp`} data-fading={fading}
      alt="" width={width} height={height} loading="eager" />
  );
}

function ThemeToggle({ mobile = false }: { mobile?: boolean }) {
  const dark = useTheme() === "dark";
  return (
    <button type="button" className={mobile ? "theme-mobile" : "theme-rail"}
      aria-label="Night mode" aria-pressed={dark} title={dark ? "Switch to day" : "Switch to night"}
      onClick={() => chooseTheme(dark ? "light" : "dark")}>
      <span className="night-option"><MoonIcon />Night</span>
      <span className="day-option"><SunIcon />Day</span>
    </button>
  );
}

export function SiteHeader() {
  const path = usePathname();
  const current = path.startsWith("/games/") ? "/games" : /^\/(projects|builds)\//.test(path) ? "/work" : path;
  const index = sections.findIndex(({ href }) => href === current);
  const { pose, nook } = sections[index] ?? sections[0];
  return (
    <>
      <nav className="rail" aria-label="Main">
        <RailArt className="rail-kitten" name={pose} width={68} height={56} />
        <ul className="tabs" style={{ "--index": index, "--tab-count": sections.length } as CSSProperties}>
          {sections.map(({ href, label, Icon }) => (
            <li key={href}>
              <Link href={href} aria-current={current === href ? "page" : undefined}>
                <Icon />{label}
              </Link>
            </li>
          ))}
          {index >= 0 && (
            <li className="buddy" aria-hidden="true">
              <ArtImage src={`/art/${pose}.webp`} alt="" width={50} height={40} loading="eager" />
            </li>
          )}
        </ul>
        <ThemeToggle />
        <RailArt className="nook" name={nook} width={276} height={490} />
      </nav>
      <ThemeToggle mobile />
    </>
  );
}
