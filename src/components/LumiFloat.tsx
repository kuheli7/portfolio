"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { startLumiFlight } from "./lumiFlight";
import { useReducedMotion } from "./useReducedMotion";

type Origin = "book" | "perch";

export function LumiFloat({ children, links }: { children: ReactNode; links: ReactNode }) {
  const reduced = useReducedMotion();
  const book = useRef<HTMLButtonElement>(null);
  const perch = useRef<HTMLSpanElement>(null);
  const [origin, setOrigin] = useState<Origin | null>(null);
  const [boops, setBoops] = useState(0);
  const flight = useRef<ReturnType<typeof startLumiFlight> | null>(null);
  const away = origin !== null;

  useLayoutEffect(() => {
    if (!origin) return;
    if (reduced) {
      const frame = requestAnimationFrame(() => setOrigin(null));
      return () => cancelAnimationFrame(frame);
    }
    const trip = startLumiFlight(perch.current!, () => setOrigin(null), origin === "book" ? book.current! : undefined);
    flight.current = trip;
    return () => {
      trip.dispose();
      flight.current = null;
    };
  }, [origin, reduced]);

  function toggle(from: Origin) {
    if (away) flight.current?.home();
    else if (reduced) setBoops(count => count + 1);
    else setOrigin(from);
  }

  const caption = away ? "Call Lumi home" : reduced ? "Boop Lumi" : "Let Lumi fly";
  const reaction = reduced && boops ? ["shy", "excited", "happy"][boops % 3] : null;
  return (
    <>
      <button className="lumi-print" ref={book} type="button" aria-label={caption + " from the book"}
        aria-pressed={away} onClick={() => toggle("book")}>
        <span className="lumi-portrait">
          <Image src={`/art/lumi/lumi-${reaction || "curious"}.svg`} alt=""
            width={282} height={282} draggable={false} unoptimized />
        </span>
        {!away && !reaction && <span className="lumi-question">?</span>}
        <span className="lumi-print-copy">
          <strong>Lumi’s<br />Night Shift</strong>
          the tiny moth who starts<br />a new hobby every night
          <span>{away ? "out exploring…" : "tonight’s hobby:"}</span>
          <b>{away ? "Call Lumi home" : reaction ? "Hehe! That tickles." : "“Ooh, shiny. New hobby.”"}</b>
        </span>
      </button>
      <div className="lumi-story">
        {children}
        <div className="lumi-actions">
          {links}
          <svg aria-hidden="true" viewBox="0 0 128 44" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M2 30C38 9 68 44 75 22S38 6 54 27Q74 52 124 6" strokeDasharray="4 5" strokeLinecap="round" />
          </svg>
          <span className="lumi-perch" data-phase={away ? "away" : "home"} ref={perch}>
            <button className="lumi-call" type="button" aria-label={caption} aria-pressed={away}
              onClick={() => toggle("perch")}>
              <span className="lumi-lift">
                <Image src={`/art/lumi/lumi-${reaction || "happy"}.svg`} alt="" width={100} height={100} draggable={false} unoptimized />
              </span>
              <span className="lumi-caption">{caption}</span>
            </button>
            {away && !reduced && (
              <>
                <span className="lumi-light" aria-hidden="true" hidden />
                <span className="lumi-anchor">
                  <button className="lumi-flyer" type="button" aria-label="Boop Lumi" onClick={() => flight.current?.poke()}>
                    <span className="lumi-face" data-from={origin} aria-hidden="true" />
                  </button>
                  <span className="lumi-burst" aria-hidden="true"><i /><i /><i /><i /><i /></span>
                  <span className="lumi-say" role="status" />
                </span>
              </>
            )}
          </span>
        </div>
      </div>
    </>
  );
}
