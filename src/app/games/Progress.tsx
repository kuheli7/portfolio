"use client";

import { useSyncExternalStore } from "react";
import { book, type GameId } from "@/games/catalog";

function subscribe(update: () => void) {
  window.addEventListener("pageshow", update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener("pageshow", update);
    window.removeEventListener("storage", update);
  };
}

export function Progress({ id }: { id: GameId }) {
  const total = useSyncExternalStore(
    subscribe,
    () => book(id).reduce((sum, v) => sum + v.stars, 0),
    () => 0,
  );
  return total > 0 ? <span className="game-stars">★ {total} / 18</span> : null;
}
