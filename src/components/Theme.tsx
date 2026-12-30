"use client";

import Image, { type ImageProps } from "next/image";
import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";

export type Theme = "light" | "dark";
const ThemeContext = createContext<Theme | null>(null);

function apply(theme: Theme) {
  const root = document.documentElement;
  // Apply the new text and backgrounds together, including on a hovered button.
  root.setAttribute("data-switching", "");
  root.dataset.theme = theme;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = getComputedStyle(root).getPropertyValue("--rail").trim();
  root.removeAttribute("data-switching");
  window.dispatchEvent(new Event("themechange"));
}

export function chooseTheme(theme: Theme) {
  try { localStorage.setItem("theme", theme); } catch { /* Private storage may be unavailable. */ }
  apply(theme);
}

function subscribe(update: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  function sync() {
    let saved;
    try { saved = localStorage.getItem("theme"); } catch { /* Follow the device. */ }
    apply(saved === "dark" || saved === "light" ? saved : media.matches ? "dark" : "light");
  }
  function storage(event: StorageEvent) {
    if (event.key === "theme" || event.key === null) sync();
  }
  window.addEventListener("themechange", update);
  window.addEventListener("storage", storage);
  media.addEventListener("change", sync);
  return () => {
    window.removeEventListener("themechange", update);
    window.removeEventListener("storage", storage);
    media.removeEventListener("change", sync);
  };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe,
    () => document.documentElement.dataset.theme as Theme, () => null);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}

export function artPath(src: string, theme: Theme) {
  return theme === "dark" ? src.replace(/^\/art\//, "/art/night/") /* design previews show untinted at night too (owner: no glaze) */ : src;
}

// Reserve the image's geometry without exposing a day URL to the preload scanner.
export function ArtImage({ src, alt, ...props }: ImageProps & { src: string }) {
  const theme = useTheme();
  const url = theme ? artPath(src, theme) :
    `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${props.width}' height='${props.height}'/%3E`;
  return <Image key={url} src={url} alt={alt} {...props} unoptimized />;
}
