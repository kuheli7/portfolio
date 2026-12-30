import type { measureJourney } from "./aboutJourney";

type FloatScene = ReturnType<typeof measureJourney>["float"];
const tau = Math.PI * 2;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

// Project the lake onto the bottom half of the painting. Distances between
// crests and the length of the highlights grow towards the viewer.
export function animatePond(page: HTMLElement, preference: MediaQueryList, float: FloatScene) {
  const stop = page.querySelector<HTMLElement>(".pond-stop")!;
  const canvas = stop.querySelector("canvas")!;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const c = ctx;
  const moon = new Image(), lake = new Image(), wake = new Image();
  // The three rows of the Blender render have different broken crests.
  // Store the point of contact so each wave stays behind as the hull moves on.
  type Wave = { born: number; x: number; row: number; impact: boolean };
  const waves: Wave[] = [];
  let nextWave = 0, variant = 0, lastAge = Infinity;
  let width = 0, height = 0, top = 0, frame = 0, time = 0, last = 0, lastPaint = 0;
  let visible = false;

  function measure() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    top = rect.top - page.getBoundingClientRect().top;
    const scale = Math.min(devicePixelRatio, 1.6, 2048 / width);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    c.setTransform(scale, 0, 0, scale, 0, 0);
  }

  function surface() {
    c.clearRect(0, 0, width, height);
    if (!lake.naturalWidth || !lake.complete) return;
    const full = height * 2;
    // Mirror the CSS cover crop on narrow screens.
    const cover = Math.max(width / lake.width, full / lake.height);
    const mobile = innerWidth <= 850;
    const dw = mobile ? lake.width * cover : width;
    const dh = mobile ? lake.height * cover : full;
    const strip = Math.max(1, height / 150);
    for (let y = 0; y < height; y += strip) {
      const z = y / height;
      const phase = 110 * Math.log(1 + 3 * z);
      const slope = Math.sin(phase - 1.5 * time) + .55 * Math.sin(phase * 1.63 + time);
      const dx = slope * (1 + 3 * z);
      const dy = Math.sin(phase * .59 - time) * z * 1.6;
      c.drawImage(lake, 0, lake.height * (.5 + (y + dy) / dh),
        lake.width, strip * lake.height / dh, (width - dw) / 2 + dx - 6, y, dw + 12, strip + .55);
    }

    // Brighten the underlying painted water, including its reflected sky.
    c.save();
    c.globalCompositeOperation = "overlay";
    c.fillStyle = "#fff";
    for (let i = 1; i <= 170; i++) {
      const z = (i * .618034) % 1;
      const y = height * z * z;
      const x = width * ((i * .7548777) % 1);
      const shine = Math.sin(time * 1.45 + i * 4.2) + .6 * Math.sin(time * 2.7 - i * 7.8);
      if (shine < .4) continue;
      c.globalAlpha = clamp((shine - .4) * .5);
      const length = (2 + z * 10) * shine;
      c.beginPath();
      c.ellipse(x + Math.sin(i + time) * 6, y + Math.sin(time * 1.3 + i) * z * 3,
        length, .4 + z * .8, 0, 0, tau);
      c.fill();
    }
    c.restore();
  }

  function reflection(image: HTMLImageElement, x: number, y: number, w: number, h: number) {
    if (!image.complete || !image.naturalWidth) return;
    const depth = h * .48;
    for (let i = 0; i < depth; i += 2) {
      const v = i / depth;
      const swell = Math.sin(i * .26 - time * 2) + .55 * Math.sin(i * .73 + time * 3);
      const offset = swell * w * (.006 + .05 * v);
      const sample = .973 - v * .91 + swell * Math.min(v, .13) * .24;
      c.globalAlpha = (.54 + .11 * swell) * (1 - v) ** 2;
      c.drawImage(image, 0, image.height * sample, image.width, image.height * 2 / depth,
        x - w / 2 + offset, y + i, w, 2.35);
    }
    c.globalAlpha = 1;
  }

  function waterContact(x: number, y: number, w: number, age: number) {
    const landed = age < lastAge && age < 1.65;
    lastAge = age;
    if (time >= nextWave || landed) {
      waves.push({ born: time, x: x / w, row: variant, impact: landed });
      variant = (variant + 1) % 3;
      nextWave = time + (landed ? .46 : 1.32 + .14 * Math.sin(time));
    }

    // A shallow trough at the waterline, lit by the pearl.
    c.save();
    c.translate(x, y);
    c.scale(w, w * .092);
    const pool = c.createRadialGradient(0, 0, 0, 0, 0, .43);
    pool.addColorStop(0, "#ffffff94");
    pool.addColorStop(.36, "#ffffff42");
    pool.addColorStop(.66, "#0000002b");
    pool.addColorStop(1, "#00000000");
    c.fillStyle = pool;
    c.fillRect(-.43, -.43, .86, .86);
    c.restore();

    while (waves.length && time - waves[0].born > 4.6) waves.shift();
    if (!wake.complete || !wake.naturalWidth) return;
    const rowHeight = wake.height / 3;
    for (const wave of waves) {
      const elapsed = time - wave.born;
      const progress = clamp(elapsed / (wave.impact ? 3.6 : 4.6));
      const center = w * (wave.x - .055 * progress);
      const size = w * (.52 + (wave.impact ? 2.52 : 1.86) * progress);
      const rise = size * rowHeight / wake.width * 1.14;
      c.globalAlpha = .86 * clamp(elapsed / .24) * (1 - progress ** 1.7) ** 1.45;
      c.drawImage(wake, 0, wave.row * rowHeight, wake.width, rowHeight,
        center - size / 2, y - rise / 2, size, rise);

      // Brief, gravity-driven droplets on either side of the landing.
      if (!wave.impact || elapsed > .8) continue;
      c.fillStyle = "#fff";
      for (let i = 0; i < 12; i++) {
        const t = elapsed - .025 * (i % 4);
        const speed = .31 + .16 * Math.sin(13 * i + 1);
        const lift = t * (speed - .77 * t);
        if (lift <= 0) continue;
        const distance = .15 + (i % 3) * .038 + t * (.18 + .14 * Math.cos(i * 9));
        const r = w * (.003 + .002 * (i % 3));
        c.globalAlpha = .88 * clamp(lift * 85);
        c.beginPath();
        c.ellipse(center + (i % 2 ? 1 : -1) * w * distance, y - w * lift, r, 1.4 * r, 0, 0, tau);
        c.fill();
      }
    }
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    time += Math.max(0, Math.min(.05, (now - last) / 1000));
    last = now;
    const boat = float(time);
    // Keep the hull and rider at display cadence. Only throttle water painting.
    if (now - lastPaint < 1000 / 32) return;
    lastPaint = now;
    const { x, w, h } = boat;
    const y = boat.y - top;
    surface();
    reflection(moon, x, y, w, h);
    // The Blender crests lighten and darken the local water, including reflections.
    c.save();
    c.globalCompositeOperation = "overlay";
    waterContact(x - .025 * w, boat.waterline - top, w, boat.age);
    c.restore();
  }

  function theme() {
    const night = document.documentElement.dataset.theme === "dark";
    if (visible && !preference.matches) lake.src = "/art/walk/moon-pond" + (night ? "-night" : "") + ".webp";
  }
  function sync() {
    cancelAnimationFrame(frame);
    const active = visible && !preference.matches && !document.hidden;
    stop.toggleAttribute("data-live", active);
    canvas.style.visibility = active ? "visible" : "hidden";
    if (!active) return;
    if (!moon.src) moon.src = "/art/walk/pearl-boat.webp";
    if (!wake.src) wake.src = "/art/walk/pearl-wake.webp";
    theme();
    measure();
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
  const observer = new IntersectionObserver(entries => {
    visible = !!entries.at(-1)?.isIntersecting;
    sync();
  });
  observer.observe(stop);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("themechange", theme);
  preference.addEventListener("change", sync);
  return { measure, dispose() {
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.removeEventListener("visibilitychange", sync);
    window.removeEventListener("themechange", theme);
    preference.removeEventListener("change", sync);
  } };
}
