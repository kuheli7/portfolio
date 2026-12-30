import { animatePond } from "./aboutPond";
import { createBoatMotion, measureJourney } from "./aboutJourney";
import { routes } from "./aboutRoute";

// Foot contacts in the original 1254 × 2338 watercolor.
const stops = [
  { x: 856, y: 563, center: 0, pose: "read", direction: 1 },
  { x: 923, y: 979, center: 949, pose: "look", direction: -1 },
  { x: 983, y: 1766, center: 1603, pose: "look", direction: -1 },
  { x: 887, y: 2276, center: 2160, pose: "look", direction: -1 },
];
const clamp = (t: number) => Math.max(0, Math.min(1, t));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
export function createWalk(stage: HTMLElement, onStop: (index: number) => void) {
  const page = stage.parentElement!;
  const find = (selector: string) => page.querySelector<HTMLElement>(selector)!;
  const tower = find(".tower");
  const paint = find(".tower-paint");
  const far = find(".tower-far");
  const near = find(".tower-near");
  const cast = find(".walk-cast");
  const cloud = find(".ride-cloud");
  const trailLayer = find(".ride-trail");
  const trail = Array.from(stage.querySelectorAll<HTMLElement>(".ride-trail i"));
  const glints = Array.from(paint.querySelectorAll<HTMLElement>(".shelf-spark"));
  const header = find(".about-stop");
  const cards = Array.from(page.querySelectorAll<HTMLElement>(".about-panels > [role=tabpanel]"));
  const actor = find(".walk-actor");
  const stairs = find(".staircase");
  const upper = find(".degrees");
  const lower = find(".descent");
  const sparks = Array.from(page.querySelectorAll<HTMLElement>(".row-spark"));
  const treads = find(".treads");
  let frame = 0, selected = 0, lastScroll = scrollY;
  let climbing = false, previousY = -Infinity, previousCamera = -Infinity;
  let glide: { from: number; index: number; start: number; duration: number } | null = null;
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const boatMotion = createBoatMotion();
  let reduced = preference.matches;
  const easing = getComputedStyle(page).getPropertyValue("--tab-ease").trim();

  // Generate one run in staircase-local pixels. The last tread ends at the final degree.
  // Fit an integer number of equal rises even when a card grows or wraps.
  function measure() {
    const origin = stage.getBoundingClientRect();
    const size = origin.width;
    const mobile = matchMedia("(max-width: 850px)").matches;
    const art = tower.getBoundingClientRect();
    const scale = art.width / 1254;
    const left = art.left - origin.left;
    const viewport = innerHeight;
    const gap = mobile ? parseFloat(getComputedStyle(header).paddingBottom) : viewport;
    const topOffset = mobile ? header.offsetHeight - gap - 12 : Math.min(0, viewport * .83 - 550 * scale);
    const towerHeight = art.height + topOffset;
    const camera = stops.map(({ center }) => center
      ? center * scale + Math.min(0, topOffset) - Math.min(620 * scale, gap / 2)
      : 0);
    const bar = parseFloat(getComputedStyle(document.body).paddingBottom);
    // Give each card enough scroll distance to reveal all its text, even at high zoom.
    const holds = cards.map(card => Math.max(0, header.offsetHeight + card.offsetHeight + bar + 24 - viewport));
    const arrivals = [0];
    for (let i = 0; i < 3; i++) {
      arrivals.push(arrivals[i] + holds[i] + (i === 2 ? towerHeight : camera[i + 1]) - camera[i]);
    }
    const journey = arrivals[3];
    page.style.setProperty("--journey", journey + "px");
    const top = upper.getBoundingClientRect();
    // Leave the door and its cream threshold fully lit above the sky blend.
    const blend = 58 * scale;
    upper.parentElement!.style.setProperty("--sky-top", (origin.top + journey - top.top - blend) + "px");
    upper.parentElement!.style.setProperty("--sky-blend", blend + "px");
    const width = mobile ? Math.min(top.width * .155, 74) : top.width * .1;
    const h = stairs.getBoundingClientRect().height;
    const start = h * .205;
    const finish = top.height - width * .34;
    const count = Math.max(4, Math.round((finish - start) / (width * .178)));
    const rise = (finish - start) / count;
    const bends = mobile ? [
      [start, .405], [.45 * h, .56], [h, .118],
    ] : [
      [start, .405], [.43 * h, .594], [.636 * h, .414], [.79 * h, .545],
      [finish, .412],
    ];
    const waves = Math.max(1, Math.round((finish - h) / (rise * 16)));
    function across(y: number) {
      if (mobile && y >= h) {
        return .118 + .026 * Math.sin(2 * Math.PI * waves * (y - h) / (finish - h));
      }
      const next = bends.findIndex(([anchor]) => anchor >= y);
      if (next === 0) return bends[0][1];
      if (next < 0) return bends[bends.length - 1][1];
      const [y0, x0] = bends[next - 1], [y1, x1] = bends[next];
      const t = (y - y0) / (y1 - y0);
      // Round off only the turns. A steeper middle would separate the stones.
      const u = t < 1/6 ? 3.6*t*t : t > 5/6 ? 1 - 3.6*(1-t)**2 : 1.2*t - .1;
      return mix(x0, x1, u);
    }

    const rows = sparks.map(spark => {
      const rect = spark.parentElement!.getBoundingClientRect();
      return (rect.top + rect.height / 2 - origin.top) / size;
    });
    const run = Array.from({ length: count + 1 }, (_, i) => {
      const y = start + rise * i;
      return { x: across(y) * top.width, y };
    });

    // Extend the same cream treads up to the threshold, in staircase pixels.
    // By the door all reading holds have elapsed and the tower is upright.
    const doorX = art.left - top.left + stops[3].x * scale;
    const doorY = origin.top + journey - top.top - (2338 - stops[3].y) * scale;
    const steps = Math.max(2, Math.round((start - doorY) / rise));
    const approach = Array.from({ length: steps - 1 }, (_, i) => {
      const t = (i + 1) / steps;
      const bend = mobile ? Math.min(top.width * .155, (start - doorY) * .22) * Math.sin(2 * Math.PI * t) : 0;
      return { x: mix(doorX, run[0].x, ease(t)) + bend, y: mix(doorY, start, t) };
    });
    const stones = [...approach, ...run];
    const total = stones.length;
    treads.style.setProperty("--tread", width + "px");
    while (treads.childElementCount > total) treads.lastElementChild!.remove();
    for (let i = 0; i < total; i++) {
      const existing = treads.children.item(i) as HTMLElement | null;
      const stone = existing ?? treads.appendChild(document.createElement("i"));
      const { x, y } = stones[i];
      stone.style.left = x + "px";
      stone.style.top = y + "px";
      stone.classList.toggle("leftward", (stones[i + 1]?.x ?? 0) < x);
      if (i % 4 === 0) {
        const flower = [3, 0, 5, 4, 1, 2][(i / 4) % 6];
        stone.style.setProperty("--flowers", `url("/art/walk/flowers${flower}.webp")`);
      }
    }
    const points = stones.map(({ x, y }) => ({
      x: (top.left - origin.left + x) / size,
      y: (top.top - origin.top + y) / size,
    }));
    const rideSize = Math.min((mobile ? 105 : 99) * scale, viewport * .105, 115);
    const dock = camera[3] + Math.min(82, (towerHeight - camera[3]) * .16);
    // Match the trail's clip box to the tower, independent of the viewport.
    trailLayer.style.left = left + "px";
    trailLayer.style.top = topOffset + "px";
    trailLayer.style.width = art.width + "px";
    trailLayer.style.height = art.height + "px";
    cast.style.transformOrigin = `${left + art.width * .7}px ${topOffset + art.height / 2}px`;
    const last = points[points.length - 1];
    const scene = measureJourney(stage, lower, { x: last.x * size, y: last.y * size },
      width * .84, mobile, journey, draw, boatMotion);
    return { points, size, height: width * .84, rows, scene, journey, arrivals, holds,
      camera, left, scale, dock, first: approach.length + 3, rideSize, towerHeight, topOffset, mobile };
  }
  let track = measure();
  // The pond and the walk overlay share the page origin but are in separate subtrees.
  const water = animatePond(page, preference, t => track.scene.float(t));

  function shine(element: HTMLElement, reverse = false) {
    if (reduced || element.getAnimations().length) return;
    const sweep = element.classList.contains("row-spark");
    const offsets = sweep ? [-300, 0, 300] : [0, 0, 0];
    element.animate(offsets.map((x, i) => ({
      opacity: i === 1 ? 1 : 0,
      transform: `translateX(${reverse ? -x : x}%) scale(${i === 1 ? 1 : .45})`,
    })), { duration: 600, easing });
  }

  function passRows(from: number, to: number) {
    track.rows.forEach((y, i) => {
      if ((from < y) !== (to < y)) shine(sparks[i], to < from);
    });
  }

  function draw(pose: string, x: number, y: number, height: number, direction: number, angle = 0) {
    actor.style.transform = `translate3d(${x - 50}px,${y - 100}px,0) rotate(${angle}deg) scale(${height * direction / 100},${height / 100})`;
    if (actor.dataset.pose !== pose) {
      actor.dataset.pose = pose;
      for (const image of actor.children) {
        (image as HTMLElement).hidden = (image as HTMLElement).dataset.pose !== pose;
      }
    }
  }

  function station(i: number) {
    const { left, topOffset, scale, rideSize } = track;
    const { x, y, pose, direction } = stops[i];
    draw(pose, left + x * scale, topOffset + y * scale, rideSize, direction);
  }

  function rideCloud(leg: number, progress: number) {
    const { left, topOffset, scale, rideSize } = track;
    const route = routes[leg];
    // Rest, summon the empty cloud, hop aboard, then follow the paint.
    // Reading this same timeline backwards also reverses both hops.
    const edge = Math.min(progress, 1 - progress);
    const stop = progress < .5 ? leg : leg + 1;
    const berth = stops[stop];
    const appear = ease(clamp((edge - .055) / .08));
    const aboard = ease(clamp((edge - .12) / .1));
    const t = clamp((progress - .22) / .56);
    const distance = route.length * (.65 * t + .35 * ease(t));
    const point = route.at(distance);
    const x = left + point.x * scale;
    const y = topOffset + point.y * scale;
    const depth = Math.sin(Math.PI * t);
    const height = rideSize * (1 + .1 * depth);
    const width = height * 1.28;
    const slope = (route.at(distance + 10).x - route.at(distance - 10).x) / 20;
    const angle = slope * 7 * depth;
    const drift = (1 - appear) * rideSize;
    cloud.style.opacity = String(appear);
    cloud.style.transform = `translate3d(${x - 50 + drift * .5}px,${y - 17 + drift * .45}px,0) rotate(${angle}deg) scale(${width / 100})`;
    if (aboard === 0) {
      station(stop);
    } else if (aboard < 1) {
      const jump = Math.sin(Math.PI * aboard) * rideSize * .72;
      draw("down", mix(left + berth.x * scale, x, aboard),
        mix(topOffset + berth.y * scale, y - width * .06, aboard) - jump,
        rideSize, point.x < berth.x ? 1 : -1);
    } else {
      draw("look", x, y - width * .06, height, leg === 1 ? 1 : -1, angle);
    }
    trailLayer.style.opacity = String(Math.min(1, depth * 3));
    if (t <= 0 || t >= 1) return;
    trail.forEach((star, i) => {
      const lag = (i + 1) / trail.length;
      const behind = route.at(distance + (climbing ? 1 : -1) * lag * 185);
      const dx = Math.sin(i * 13) * (3 + lag * 8);
      star.style.transform = `translate3d(${behind.x * scale + dx - 5}px,${behind.y * scale - 5}px,0) scale(${(i % 3 ? 1.15 : 1.9) - lag * .55})`;
      star.style.opacity = String(1 - lag * .68);
    });
  }

  function render() {
    const { arrivals, holds, journey, camera, towerHeight, dock, points, scene, height, size } = track;
    const y = Math.max(0, scrollY);
    if (lastScroll !== y) climbing = y < lastScroll;
    lastScroll = y;
    const index = arrivals.findLastIndex(at => at <= y + .5);
    const read = Math.max(0, Math.min(holds[index] ?? 0, y - arrivals[index]));
    const position = index === 3 ? towerHeight : camera[index] + Math.max(0, y - arrivals[index] - read);
    const next = index < 3 && position >= (camera[index] + camera[index + 1]) / 2 ? index + 1 : index;
    if (selected !== next) {
      selected = next;
      onStop(selected);
      if (reduced) {
        (cards[selected] ?? upper).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing });
      }
    }

    // Keep the cards readable when they exceed one viewport. The camera waits
    // during this portion of the scroll, then travels at page speed.
    const distance = index < 3 ? position - camera[index] : 0;
    const progress = index < 3 ? distance / (camera[index + 1] - camera[index]) : 0;
    // On narrow screens the card follows the art in normal reading order.
    // Fade the finished card before making room for the next illustration.
    const stacked = track.mobile || read > innerHeight / 3;
    const lift = stacked ? (progress < .1 ? read : 0) : read * (1 - ease(clamp(distance / 280)));
    header.style.transform = `translateY(${-lift}px)`;
    header.style.opacity = stacked && read > 0
      ? String(1 - ease(clamp(progress / .1)) + ease(clamp((progress - .5) / .34))) : "1";
    const offset = Math.min(y, journey) - position;
    const turn = reduced ? 0 : 3.4 * Math.sin(4 * Math.PI * clamp(position / camera[3]));
    tower.style.transform = `translate3d(0,${offset + track.topOffset}px,0)`;
    paint.style.transform = `perspective(4200px) rotateY(${turn}deg)`;
    far.style.transform = `translate3d(0,${offset + position * .8}px,0)`;
    near.style.transform = `translate3d(0,${offset - position * .22}px,0)`;
    far.style.opacity = String(.75 * clamp((towerHeight - position - innerHeight * .65) / 320));
    near.style.opacity = String(clamp((towerHeight - position) / 240));
    // Reveal the Education crescent only after leaving the tower, even on
    // unusually tall screens where both painted skies fit in the viewport.
    upper.style.setProperty("--moon-cover", String(1 - ease(clamp((position - dock) / 110))));
    glints.forEach((glint, i) => {
      if (Math.abs(position - camera[i]) < 45 && Math.abs(previousCamera - camera[i]) >= 45) shine(glint);
    });
    previousCamera = position;

    // Share the painting's perspective until the step off the threshold.
    // Exactly one actor owns the pose throughout, including both handovers.
    const walking = position >= dock;
    cast.style.transform = walking ? "none" : `translateY(${offset}px) ${paint.style.transform}`;
    const { first } = track;
    const { end } = scene;
    actor.toggleAttribute("data-off-stairs", y >= end);
    scene.render(y, reduced);
    const step = y >= journey
      ? Math.round(mix(first, points.length - 1, clamp((y - journey) / (end - journey))))
      : Math.round(first * clamp((position - dock) / (towerHeight - dock)));
    if (y >= end) {
      const crossing = (y + innerHeight * .53) / size;
      passRows(previousY, crossing);
      previousY = crossing;
      return;
    }
    if (!reduced && position < camera[3]) {
      rideCloud(index, progress);
      return;
    }
    cloud.style.opacity = "0";
    trailLayer.style.opacity = "0";
    if (!walking) {
      station(selected);
      return;
    }
    if (reduced) {
      draw("follow", points[first].x * size, points[first].y * size, height, -1);
      return;
    }
    const here = points[step];
    const toward = points[step + (climbing ? -1 : 1)];
    const pose = climbing ? (step % 2 ? "climb" : "plant") : (step % 2 ? "follow" : "lead");
    const growth = ease(clamp(step / (first - 3)));
    draw(pose, here.x * size, here.y * size, mix(track.rideSize, height, growth),
      toward && toward.x > here.x ? -1 : 1);
    passRows(previousY, here.y);
    previousY = here.y;
  }

  function follow(now: number) {
    frame = 0;
    if (glide) {
      const t = clamp((now - glide.start) / glide.duration);
      window.scrollTo({ top: mix(glide.from, track.arrivals[glide.index], ease(t)), behavior: "instant" });
      if (t === 1) glide = null;
      else schedule();
    }
    render();
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(follow);
  }
  function resize() {
    track = measure();
    water?.measure();
    previousCamera = -Infinity;
    render();
  }
  function interrupt() { glide = null; }
  function select(index: number) {
    // A click can arrive before the media query's change event.
    reduced = preference.matches;
    if (reduced) {
      interrupt();
      window.scrollTo({ top: track.arrivals[index], behavior: "instant" });
      render();
      return;
    }
    const fraction = Math.abs(track.arrivals[index] - scrollY) / track.journey;
    const duration = Math.max(1200, Math.min(3200, 3200 * fraction));
    glide = { from: scrollY, index, start: performance.now(), duration };
    schedule();
  }
  function motionChange() {
    if (reduced === preference.matches) return;
    interrupt();
    reduced = preference.matches;
    previousCamera = -Infinity;
    render();
  }
  preference.addEventListener("change", motionChange);
  const observer = new ResizeObserver(resize);
  for (const element of [stage, upper, lower, header, ...cards, document.documentElement]) observer.observe(element);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", resize);
  window.addEventListener("wheel", interrupt, { passive: true });
  window.addEventListener("touchstart", interrupt, { passive: true });
  window.addEventListener("keydown", interrupt, true);
  render();

  return { select, dispose() {
    water?.dispose();
    cancelAnimationFrame(frame);
    observer.disconnect();
    preference.removeEventListener("change", motionChange);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", resize);
    window.removeEventListener("wheel", interrupt);
    window.removeEventListener("touchstart", interrupt);
    window.removeEventListener("keydown", interrupt, true);
  } };
}
