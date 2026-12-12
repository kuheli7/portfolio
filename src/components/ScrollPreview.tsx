"use client";

import { useEffect, useState } from "react";
import { useShown } from "./useShown";

type Props = { still: string; scroll: string; alt: string; href: string };

// Swaps the still for the looping scroll only while the card is on screen (and never under reduced motion)
export function ScrollPreview({ still, scroll, alt, href }: Props) {
  const [ref, shown] = useShown<HTMLAnchorElement>(0.3);
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  return (
    <a ref={ref} href={href} target="_blank" rel="noreferrer" className="frame" aria-label={`${alt} (opens the live site)`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={shown && !reduced ? scroll : still} alt="" loading="lazy" />
    </a>
  );
}
