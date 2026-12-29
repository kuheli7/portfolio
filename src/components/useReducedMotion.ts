"use client";

import { useSyncExternalStore } from "react";

function preference() {
  return window.matchMedia("(prefers-reduced-motion: reduce)");
}

function subscribe(update: () => void) {
  const media = preference();
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => preference().matches, () => true);
}
