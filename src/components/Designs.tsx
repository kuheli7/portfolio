"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollPreview } from "./ScrollPreview";
import { artPath, useTheme } from "./Theme";
import { designSites, type DesignSite } from "@/data/projects";
import { GitHubIcon } from "./icons";
import { TagList } from "./ui";
import { useReducedMotion } from "./useReducedMotion";

// Wordmarks cropped from the original desktop headers to fit the arched windows.
const wordmarks: Record<string, string> = {
  gulab: "120 38 192 38",
  brew: "125 37 162 40",
  terac: "240 14 81 36",
};

function DesignCard({ site, active, onActivate }: {
  site: DesignSite;
  active: boolean;
  onActivate: (id: string | null) => void;
}) {
  const { id, name, desktop, portrait, scroll, tagline, live, code, summary, stack } = site;
  const theme = useTheme();
  const [hovered, setHovered] = useState(false);
  const turned = active || hovered;

  return (
    <article
      id={id}
      onPointerEnter={event => {
        if (event.pointerType !== "touch" && matchMedia("(hover: hover)").matches) setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={event => {
        // Pointer activation is handled by click, after the browser focuses the button.
        if (event.target.matches(":focus-visible")) onActivate(id);
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget) && active) onActivate(null);
      }}
    >
      <div className="dome" data-turned={turned}>
        <button
          type="button"
          id={`about-${id}`}
          className="dome-window dome-toggle"
          aria-label={`About ${name}`}
          aria-pressed={turned}
          aria-controls={`summary-${id}`}
          onClick={() => {
            setHovered(false);
            onActivate(turned ? null : id);
          }}
        />
        <div className="dome-turn">
          <div className="dome-face dome-front" inert={turned}>
            <div className="dome-window dome-preview">
              {theme && (
                <ScrollPreview
                  key={theme}
                  still={artPath(portrait, theme)}
                  animated={artPath(scroll, theme)}
                  width={600}
                  height={800}
                  alt={`Homepage preview of ${name}`}
                />
              )}
              <div className="dome-brand" aria-hidden="true">
                {wordmarks[id] ? (
                  <svg viewBox={wordmarks[id]} overflow="hidden">
                    <image href={desktop.src} width={desktop.width} height={desktop.height} />
                  </svg>
                ) : name}
              </div>
            </div>
            <div className="dome-frame" aria-hidden="true" />
          </div>
          <div className="dome-face dome-back" id={`summary-${id}`} inert={!turned}>
            <div className="dome-window">
              <div className="dome-copy">
                <div>
                  <p>{summary}</p>
                  {stack && <TagList tags={stack} />}
                  <label htmlFor={`about-${id}`} aria-hidden="true" />
                </div>
              </div>
            </div>
            <div className="dome-frame" aria-hidden="true" />
          </div>
          <footer>
            <h2>{name}</h2>
            <p>{tagline}</p>
            <div className="dome-links">
              <a href={live} aria-label={`Live site for ${name}`}>
                Live site
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M2 14 14 2M3 2H14V13" fill="none" stroke="currentColor" strokeWidth="2.2" />
                </svg>
              </a>
              <span aria-hidden="true">|</span>
              <a href={code} aria-label={`Code for ${name} on GitHub`}><GitHubIcon /> Code</a>
            </div>
          </footer>
        </div>
      </div>
    </article>
  );
}

export function Designs() {
  const [active, setActive] = useState<string | null>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = gallery.current!;
    // Choose once, even if the motion preference changes during the visit.
    el.dataset.flowers ??= Math.random() < 0.5 ? "pink" : "lilac";
    if (reduced) return;
    const timer = window.setInterval(() => {
      el.dataset.cycling = "";
      el.dataset.flowers = el.dataset.flowers === "pink" ? "lilac" : "pink";
    }, 12000);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <div className="designs" ref={gallery}>
      <div className="design-sky" aria-hidden="true" />
      <h1><span className="sr-only">Designs</span><span className="design-title" aria-hidden="true" /></h1>
      <section className="design-grid" aria-label="Projects">
        {designSites.map(site => (
          <DesignCard key={site.id} site={site} active={active === site.id} onActivate={setActive} />
        ))}
      </section>
    </div>
  );
}
