"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowRightIcon, ExternalIcon } from "@/components/icons";
import { ArtImage } from "@/components/Theme";
import type { buildStories } from "@/data/builds";

type Story = (typeof buildStories)[string];

export function BuildPhoto({ slug, name, photo }: { slug: string; name: string; photo: Story["photo"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [width, height, caption, alt] = photo;
  const src = `/media/builds/${slug}-real.webp`;
  return (
    <figure className="build-photo">
      <a href={src} aria-label={`Enlarge the original ${name} screenshot`} onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
        event.preventDefault();
        dialog.current.showModal();
        dialog.current.scrollTop = 0;
      }}>
        <Image src={src} width={width} height={height} alt={alt} loading="eager" unoptimized />
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6M7 10h6m-3-3v6" />
        </svg>
      </a>
      <figcaption>{caption}</figcaption>
      <Image className="build-seal" src={`/art/stamp-${slug}.webp`} width={300} height={300} alt="" unoptimized />
      <dialog ref={dialog} aria-label={`Original ${name} screenshot`} onClick={event => {
        if (event.target === dialog.current) dialog.current.close();
      }}>
        <form method="dialog">
          <a href={src}>Full size <ExternalIcon /></a>
          <button aria-label="Close screenshot">×</button>
        </form>
        <Image src={src} width={width} height={height} alt={alt} unoptimized />
      </dialog>
    </figure>
  );
}

export function Walkthrough({ steps }: { steps: Story["steps"] }) {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);

  function select(index: number) {
    const next = (index + steps.length) % steps.length;
    setCurrent(next);
    tabs.current?.querySelectorAll("button")[next].focus({ preventScroll: true });
  }

  return (
    <section className="build-steps" aria-labelledby="how">
      <h2 id="how">How it works</h2>
      <div role="tablist" aria-labelledby="how" ref={tabs}>
        {steps.map(([label], i) => (
          <button type="button" key={label} id={`step-${i}`} role="tab" aria-selected={current === i}
            tabIndex={current === i ? 0 : -1} aria-controls={`panel-${i}`} onClick={() => select(i)}
            onKeyDown={event => {
              const keys: Record<string, number> = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: steps.length - 1 };
              if (Object.hasOwn(keys, event.key)) {
                event.preventDefault();
                select(keys[event.key]);
              }
            }}>
            <span>{i + 1}</span>{label}
          </button>
        ))}
      </div>
      {steps.map(([label, title, text], i) => (
        <div key={label} role="tabpanel" id={`panel-${i}`} aria-labelledby={`step-${i}`} hidden={current !== i} tabIndex={0}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
      <div className="build-trail" aria-hidden="true">
        <ArtImage src="/art/satchel.webp" width={180} height={180} alt="" style={{ left: `${current * 50}%` }} />
      </div>
      <div className="build-step-foot">
        <span>Step {current + 1} of {steps.length}</span>
        <button onClick={() => select(current + 1)}>{current === steps.length - 1 ? "Start over" : "Next step"}<ArrowRightIcon /></button>
      </div>
    </section>
  );
}
