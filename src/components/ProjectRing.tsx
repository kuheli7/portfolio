"use client";

import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { ProjectFrame } from "./ProjectTransition";
import { useReducedMotion } from "./useReducedMotion";

type Drag = {
  id: number;
  x: number;
  y: number;
  last: number;
  time: number;
  speed: number;
  width: number;
  start: number;
};

export function ProjectRing({ projects }: { projects: { slug: string; name: string; card: ReactNode }[] }) {
  const count = projects.length;
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const orbit = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLElement>(null);
  const spin = useRef({ position: 0, target: 0, frame: 0, fade: null as Animation | null });
  const drag = useRef<Drag | null>(null);
  const wheel = useRef({ timer: 0, position: 0 });
  const dragged = useRef(false);

  function wrap(index: number) {
    return (index % count + count) % count;
  }

  function focusTab(index: number) {
    tabs.current?.querySelectorAll("button")[wrap(index)].focus({ preventScroll: true });
  }

  // Keep fractional turns out of React. CSS projects the angle onto the tilted ring.
  function render(position: number) {
    const current = spin.current;
    const next = wrap(Math.round(position));
    orbit.current!.style.setProperty("--turn", `${position * 360 / count}deg`);
    stage.current!.style.setProperty("--contact", String(Math.abs(Math.cos(position * Math.PI))));
    if (next !== wrap(Math.round(current.position))) {
      if (orbit.current!.contains(document.activeElement)) focusTab(next);
      setActive(next);
    }
    current.position = position;
  }

  function stop() {
    clearTimeout(wheel.current.timer);
    wheel.current.timer = 0;
    cancelAnimationFrame(spin.current.frame);
    spin.current.fade?.cancel();
    spin.current.fade = null;
  }

  function go(target: number) {
    stop();
    const current = spin.current;
    current.target = target;
    const start = current.position;
    if (start === target) return;
    if (reduced) {
      const timing = { duration: 150, easing: "ease-in-out" };
      current.fade = orbit.current!.animate({ opacity: [1, 0] }, timing);
      current.fade.onfinish = () => {
        render(target);
        current.fade = orbit.current!.animate({ opacity: [0, 1] }, timing);
      };
      return;
    }
    const duration = 600 * Math.max(.48, Math.sqrt(Math.abs(target - start)));
    let begin: number | undefined;
    function tick(now: number) {
      begin ??= now;
      const t = Math.max(0, Math.min(1, (now - begin) / duration));
      render(start + (target - start) * t * t * (3 - 2 * t));
      if (t < 1) current.frame = requestAnimationFrame(tick);
    }
    current.frame = requestAnimationFrame(tick);
  }

  function choose(index: number) {
    // Cross the last/first seam when that is the shorter route.
    go(index + count * Math.round((spin.current.position - index) / count));
  }

  function onKey(event: KeyboardEvent) {
    if (drag.current || event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    go(spin.current.target + (event.key === "ArrowLeft" ? -1 : 1));
    if (tabs.current?.contains(document.activeElement) || orbit.current!.contains(document.activeElement)) {
      focusTab(spin.current.target);
    }
  }

  function stepWidth() {
    const factor = Number(getComputedStyle(scene.current!).getPropertyValue("--drag-factor"));
    return orbit.current!.firstElementChild!.clientWidth * factor;
  }

  const onWheel = useEffectEvent((event: WheelEvent) => {
    if (drag.current || event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    const gesture = wheel.current;
    if (!gesture.timer) gesture.position = spin.current.position;
    stop();
    const width = stepWidth();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? width : 1;
    gesture.position += event.deltaX * unit / width;
    spin.current.target = Math.round(gesture.position);
    if (!reduced) render(gesture.position);
    gesture.timer = window.setTimeout(() => go(Math.round(gesture.position)), 130);
  });

  const settle = useEffectEvent(() => {
    stop();
    render(spin.current.target);
  });

  // Returning from a case study takes precedence over the Daylight opening pose.
  useLayoutEffect(() => {
    const daylight = document.documentElement.dataset.theme === "light";
    const slug = history.state?.featuredSlug ?? (daylight ? "creditlens" : projects[0].slug);
    const index = projects.findIndex(project => project.slug === slug);
    if (index >= 0) {
      spin.current.target = index;
      settle();
    }
  }, [projects]);

  useEffect(() => {
    settle();
    const el = scene.current!;
    function turn(event: WheelEvent) { onWheel(event); }
    el.addEventListener("wheel", turn, { passive: false });
    return () => {
      stop();
      el.removeEventListener("wheel", turn);
    };
  }, [reduced]);

  function press(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    dragged.current = false;
    drag.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY, last: event.clientX, time: event.timeStamp,
      width: stepWidth(), speed: 0, start: spin.current.position,
    };
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (d?.id !== event.pointerId) return;
    const dx = d.x - event.clientX;
    if (!dragged.current) {
      const dy = Math.abs(d.y - event.clientY);
      if (Math.max(Math.abs(dx), dy) < 6) return;
      if (dy >= Math.abs(dx)) {
        drag.current = null;
        return;
      }
      stop();
      dragged.current = true;
      d.start = spin.current.position;
      event.currentTarget.setPointerCapture(d.id);
    }
    const dt = Math.max(8, event.timeStamp - d.time);
    d.speed = .35 * d.speed + .65 * (d.last - event.clientX) / dt;
    d.last = event.clientX;
    d.time = event.timeStamp;
    if (!reduced) render(d.start + dx / d.width);
  }

  function release(event: PointerEvent<HTMLDivElement>) {
    // Touch capture transfers from the pressed child to the scene on the first move.
    if (event.type === "lostpointercapture" && event.target !== event.currentTarget) return;
    const d = drag.current;
    if (d?.id !== event.pointerId) return;
    drag.current = null;
    if (!dragged.current) return;
    const speed = event.timeStamp - d.time > 95 ? 0 : d.speed;
    const coast = Math.max(-.62, Math.min(.62, speed * 145 / d.width));
    const next = d.start + (d.x - d.last) / d.width + coast;
    go(Math.round(event.type === "pointerup" ? next : spin.current.position));
  }

  return (
    <section id="work" className="home-ring" aria-roledescription="carousel" aria-labelledby="ring-title">
      <div className="ring-sky" aria-hidden="true" />
      <div className="ring-size">
        <div className="ring-stage" ref={stage}>
          <h2 id="ring-title">Featured work</h2>
          <div className="ring-gallery" onKeyDown={onKey}>
            <svg width="0" height="0" aria-hidden="true" focusable="false">
              <defs>
                <filter id="ring-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
                  <feImage href="/art/ring-lens.svg" preserveAspectRatio="none" result="rim" />
                  <feDisplacementMap in="SourceGraphic" in2="rim" xChannelSelector="R" yChannelSelector="G" scale="32" />
                </filter>
              </defs>
            </svg>
            <div className="ring-deck" aria-hidden="true"><i /><i /></div>
            <div className="ring-shadow" />
            <div className="ring-scene" ref={scene} role="group" tabIndex={0}
              aria-label="Featured projects, use left and right arrow keys"
              onPointerDown={press} onPointerMove={move}
              onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}
              onDragStart={event => event.preventDefault()}
              onClickCapture={event => {
                if (dragged.current && event.detail) {
                  event.preventDefault();
                  event.stopPropagation();
                }
              }}>
              <div className="ring-orbit" ref={orbit}>
                {projects.map(({ slug, name, card }, index) => (
                  <ProjectFrame key={slug} slug={slug}>
                    <article aria-label={`${name}, ${index + 1} of ${count}`}
                      aria-hidden={active !== index} style={{ "--slot": `${index * 360 / count}deg` } as CSSProperties}
                      onClick={() => { if (active !== index) choose(index); }}>
                      <div inert={active !== index}>{card}</div>
                    </article>
                  </ProjectFrame>
                ))}
              </div>
            </div>
          </div>
          <span className="sr-only" aria-live="polite" aria-atomic="true">{projects[active].name}, {active + 1} of {count}</span>
        </div>
      </div>
    </section>
  );
}
