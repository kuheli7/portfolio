import type { shine, ShineName } from "./shine";

type Point = { id: number; x: number; y: number; tap: boolean; up: boolean };

// The painting is interactive, but the intro and scene controls sit above it.
export function paintingShine(hero: HTMLElement, stage: HTMLElement, name: ShineName) {
  const controller = new AbortController();
  const passive = { passive: true, signal: controller.signal };
  let effect: Awaited<ReturnType<typeof shine>>;
  let point: Point | undefined;
  let timer: number | undefined;

  function painted(target: EventTarget | null) {
    return target instanceof Element && hero.contains(target) && !target.closest(".intro, .scene-controls");
  }

  function leave() {
    window.clearTimeout(timer);
    point = undefined;
    effect?.leave();
  }

  function stop() {
    effect?.stop();
    effect = undefined;
    leave();
  }

  function track() {
    if (!point) return;
    const { x, y, tap } = point;
    // Touch capture and scrolling can put a control under the pointer.
    if (!painted(document.elementFromPoint(x, y))) return leave();
    if (!effect) return;
    effect.move(x, y, tap);
    point.tap = false;
  }

  function release() {
    if (!point) return;
    point.up = true;
    if (effect) timer = window.setTimeout(leave, 300);
  }

  async function input(event: PointerEvent) {
    if (!event.isPrimary) return;
    if (!painted(event.target)) return leave();
    window.clearTimeout(timer);
    const first = !point;
    const p = point ??= { id: event.pointerId, x: 0, y: 0, tap: false, up: false };
    p.id = event.pointerId;
    p.x = event.clientX;
    p.y = event.clientY;
    p.up = false;
    if (event.type === "pointerdown") p.tap = true;
    if (!effect) {
      if (!first) return;
      // Keep a short tap through loading and decoding, unless the scene changed.
      const layer = await import("./shine").catch(() => null);
      if (point !== p) return;
      const next = await layer?.shine(stage, name);
      if (point !== p) return;
      if (!next) return stop();
      effect = next;
      if (p.up) release();
    }
    track();
  }

  hero.addEventListener("pointermove", input, passive);
  hero.addEventListener("pointerdown", input, passive);
  hero.addEventListener("pointerover", e => {
    if (point?.id === e.pointerId && !painted(e.target)) leave();
  }, passive);
  hero.addEventListener("pointerup", e => {
    if (point?.id === e.pointerId && e.pointerType !== "mouse") release();
  }, passive);
  hero.addEventListener("pointerleave", e => {
    if (point?.id === e.pointerId && !point.up) leave();
  }, passive);
  hero.addEventListener("pointercancel", e => {
    if (point?.id === e.pointerId) stop();
  }, passive);
  window.addEventListener("scroll", track, passive);
  window.addEventListener("blur", stop, passive);
  return () => {
    controller.abort();
    stop();
  };
}
