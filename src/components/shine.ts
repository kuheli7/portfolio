type Context = CanvasRenderingContext2D;
type Stops = [number, string][];
type Frame = {
  present: boolean; tap: boolean; first: boolean; moving: boolean;
  t: number; dt: number; elapsed: number; idle: number; fade: number;
  x: number; y: number; tx: number; ty: number; dx: number; dy: number; distance: number;
};
type Render = (frame: Frame) => boolean;

const clamp = (x: number) => Math.max(0, Math.min(1, x));
function smooth(x: number) {
  x = clamp(x);
  return x * x * (3 - 2 * x);
}

function surface(parent: HTMLElement, w: number, h: number, blend = 'normal', resolution = 1, round = Math.round) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;width:100%;height:100%';
  parent.appendChild(canvas);
  if (blend !== 'normal') canvas.style.mixBlendMode = blend;
  const scale = Math.min(1.5, window.devicePixelRatio || 1) * resolution;
  canvas.width = Math.max(1, round(w * scale));
  canvas.height = Math.max(1, round(h * scale));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  ctx.scale(canvas.width / w, canvas.height / h);
  return ctx;
}

const random = Math.random;
const tau = Math.PI * 2;
let bubbleArt: ReturnType<typeof makeBubbles>;
let mistArt: ReturnType<typeof makeMist>;

function tile(size = 128) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  const r = size / 2;
  ctx.setTransform(r, 0, 0, r, r, r);
  return ctx;
}

function tint(gradient: CanvasGradient, stops: Stops) {
  for (const [at, color] of stops) gradient.addColorStop(at, color);
  return gradient;
}

function wash(ctx: Context, stops: Stops) {
  ctx.fillStyle = tint(ctx.createRadialGradient(0, 0, 0, 0, 0, 1), stops);
  ctx.fillRect(-1, -1, 2, 2);
}

function disc(stops: Stops, size?: number) {
  const ctx = tile(size);
  wash(ctx, stops);
  return ctx.canvas;
}

function gleam(ctx: Context, x: number, y: number, rx: number, ry: number, angle: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(rx, ry);
  wash(ctx, [[0, '#fff6dc'], [.32, '#fff6dcf5'], [.63, '#fff6dc99'], [1, '#fff6dc00']]);
  ctx.restore();
}

function dab(ctx: Context, image: CanvasImageSource, x: number, y: number, r: number) {
  ctx.drawImage(image, x - r, y - r, 2 * r, 2 * r);
}

// Particle slots are reused once their animation finishes.
function pool<T extends object>(count: number, fields: T) {
  return Array.from({ length: count }, () => ({
    until: -Infinity, born: 0, x: 0, y: 0, ...fields,
  }));
}

function available<T extends { until: number; born: number }>(items: T[], t: number, burst = false) {
  let oldest = items[0];
  for (let i = 0; i < items.length; i++) {
    const p = items[i];
    if (p.until <= t) return p;
    if (p.born < oldest.born) oldest = p;
  }
  return burst ? oldest : null;
}

const hearts = [0, -.17, -.05, -.05];
let petalLoad: Promise<HTMLImageElement[] | null>;
let glow: HTMLCanvasElement, glint: HTMLCanvasElement;

function loadPetals() {
  return petalLoad ||= Promise.all(['blush', 'rose', 'lilac', 'cream'].map(async color => {
    const image = new Image();
    image.src = '/art/petal-' + color + '.webp';
    await image.decode();
    return image;
  })).catch(() => null);
}

function petals(parent: HTMLElement, w: number, h: number, images: HTMLImageElement[]): Render {
  const light = surface(parent, w, h, 'overlay', .5, Math.floor);
  const ctx = surface(parent, w, h, 'normal', 1, Math.floor);
  glow ||= disc([[0, '#fff6dc'], [.31, '#f7b9d3ac'], [1, '#c9a7f000']], 64);
  glint ||= disc([[0, '#fffff2'], [.42, '#fff8cfc9'], [1, '#fff5c000']], 32);
  const blooms = pool(34, {
    life: 0, d: 0, lift: 0, fall: 0, drift: 0, phase: 0, turn: 0, angle: 0,
    pic: images[0], width: 0, heart: 0,
  });
  let carry = 1;

  function lift(s: Frame, offset: number) {
    const p = available(blooms, s.t);
    if (!p) return;
    p.born = s.t;
    p.life = 4.1 + 1.65 * random();
    p.until = s.t + p.life;
    p.x = s.x - s.dx * offset + (random() - .5) * 16;
    p.y = s.y - s.dy * offset + (random() - .5) * 14;
    p.d = 18 + 16 * random();
    p.lift = 29 + 40 * random();
    p.fall = 22 + 18 * random();
    p.drift = (random() - .5) * 37;
    p.phase = tau * random();
    p.turn = .34 + .29 * random();
    p.angle = (random() - .5) * 2.8;
    const variant = Math.floor(random() * images.length);
    p.pic = images[variant];
    p.width = p.d * p.pic.width / p.pic.height;
    p.heart = hearts[variant] * p.width;
  }

  return s => {
    ctx.clearRect(0, 0, w, h);
    light.clearRect(0, 0, w, h);
    if (s.present && (s.first || s.tap || s.distance > 0)) {
      carry += Math.min(s.distance / 37, s.dt * 7.4);
      if (s.tap) carry = 1;
      while (carry >= 1) {
        carry--;
        lift(s, random());
      }
    }
    let alive = false;
    for (let i = 0; i < blooms.length; i++) {
      const p = blooms[i];
      if (s.t >= p.until) continue;
      alive = true;
      const age = s.t - p.born, u = age / p.life;
      const sway = Math.sin(p.phase + 1.57 * age);
      const x = p.x + age * p.drift + 20 * (sway - Math.sin(p.phase));
      const y = p.y - p.lift * (1 - Math.exp(-2.3 * age)) + p.fall * (age - 1 + Math.exp(-age));
      // One glint as the petal turns face-on.
      const tilt = (u - p.turn) * 4.7;
      const shine = Math.exp(-3.8 * tilt * tilt);
      const depth = .29 + .71 * Math.abs(Math.cos(tilt));
      const a = smooth(age / .34) * (1 - smooth((u - .68) / .32));
      light.globalAlpha = a * (.57 + .43 * shine);
      dab(light, glow, x, y, p.d * 1.1);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(p.angle + .48 * sway + tilt * .36);
      ctx.scale(depth, 1);
      ctx.globalAlpha = a * (.84 + .16 * depth);
      ctx.drawImage(p.pic, -p.width / 2, -p.d / 2, p.width, p.d);
      ctx.globalAlpha = a * (.42 + .54 * shine);
      dab(ctx, glint, p.heart, .26 * p.d, .24 * p.d);
      ctx.restore();
    }
    if (!s.present) light.canvas.style.opacity = ctx.canvas.style.opacity = String(s.fade);
    if (!alive) carry = 1;
    return alive;
  };
}

function makeBubbles() {
  // The colours revolve inside the film. The reflected window stays put.
  const film = tile();
  film.fillStyle = tint(film.createConicGradient(0, 0, 0), [
    [0, '#c9a7f0'], [.14, '#cfe0fb'], [.29, '#cfeedd'], [.4, '#fff6dc'],
    [.52, '#f7b9d3'], [.69, '#eb8fb5'], [.79, '#cfeedd'], [.91, '#cfe0fb'], [1, '#c9a7f0']
  ]);
  film.fillRect(-1, -1, 2, 2);
  film.globalCompositeOperation = 'destination-in';
  wash(film, [[0, '#fff6dc00'], [.54, '#fff6dc08'], [.79, '#fff6dc21'],
    [.9, '#fff6dc65'], [.955, '#fff6dce6'], [1, '#fff6dc00']]);

  const glass = tile();
  wash(glass, [[0, '#9a76cf00'], [.43, '#9a76cf00'], [.59, '#9a76cf1c'],
    [.69, '#9a76cf77'], [.76, '#9a76cf44'], [1, '#9a76cf00']]);
  gleam(glass, -.31, -.43, .26, .105, -.59);
  gleam(glass, .27, .49, .19, .055, -.48);
  return {
    glass: glass.canvas, film: film.canvas,
    light: disc([[0, '#cfe0fb23'], [.65, '#fff6dc3b'], [.91, '#cfeedd68'], [1, '#cfeedd00']]),
    puff: disc([[0, '#c9a7f000'], [.43, '#c9a7f000'], [.57, '#9a76cf40'],
      [.69, '#fff6dc9c'], [.79, '#f7b9d35c'], [1, '#c9a7f000']])
  };
}

function bubbles(parent: HTMLElement, w: number, h: number): Render {
  const light = surface(parent, w, h, 'screen', .5);
  const ctx = surface(parent, w, h);
  const art = bubbleArt ||= makeBubbles();
  const drops = pool(16, { life: 0, d: 0, phase: 0, vx: 0, rise: 0, spin: 0 });
  let carry = 1;

  function release(s: Frame, speed: number, burst: boolean, offset: number) {
    const p = available(drops, s.t, burst);
    if (!p) return;
    p.born = s.t;
    p.d = burst ? 13 + random() * 19 : 38 - 28 * speed + random() * (16 - 7 * speed);
    p.x = burst ? s.tx + offset * 14 : s.x - offset * s.dx;
    p.y = (burst ? s.ty : s.y - offset * s.dy) + (random() - .5) * 12;
    p.phase = random() * tau;
    p.vx = burst ? 21 * offset : (random() - .5) * 22;
    p.rise = 24 + random() * 13 + (54 - p.d) * .31;
    p.spin = (.52 + random() * .45) * (random() < .5 ? 1 : -1);
    p.life = Math.min(4.15 - 1.94 * speed + random() * .86,
      Math.max(.78, (p.y - p.d * .48) / p.rise));
    p.until = s.t + p.life + .55;
  }

  return s => {
    ctx.clearRect(0, 0, w, h);
    light.clearRect(0, 0, w, h);
    if (s.tap) {
      for (let i = 0; i < 4; i++) release(s, .5, true, i - 1.5);
      carry = 0;
    } else if (s.present && (s.first || s.distance > 0)) {
      const speed = smooth((s.distance / s.dt - 70) / 470);
      carry += Math.min(s.distance / 72, s.dt * 6 + s.distance / 340);
      while (carry >= 1) {
        carry--;
        release(s, speed, false, random());
      }
    }

    let alive = false;
    for (let i = 0; i < drops.length; i++) {
      const p = drops[i];
      if (s.t >= p.until) continue;
      alive = true;
      const age = s.t - p.born;
      const swing = p.phase + age * 1.61;
      const x = p.x + p.vx * age + 11 * (Math.sin(swing) - Math.sin(p.phase));
      const y = p.y - age * p.rise + 3 * (Math.cos(swing) - Math.cos(p.phase));
      const r = 5 + (p.d * .5 - 5) * (.68 + .32 * smooth(age / .45));
      const pop = clamp((age - p.life) / .55);
      if (pop < .36) {
        const a = smooth(age / .24) * (1 - smooth(pop / .36));
        light.globalAlpha = a;
        dab(light, art.light, x, y, r);
        ctx.save();
        ctx.translate(x, y);
        const wobble = Math.min(.032, (r - 5) / r, (27 - r) / r) * Math.sin(p.phase + age * 2.55);
        ctx.scale(1 + wobble, 1 - wobble);
        ctx.globalAlpha = a;
        dab(ctx, art.glass, 0, 0, r * 1.42);
        ctx.rotate(p.phase + age * p.spin + .24 * Math.sin(swing));
        dab(ctx, art.film, 0, 0, r);
        ctx.restore();
      }
      if (pop > 0) {
        ctx.globalAlpha = smooth(pop / .28) * (1 - smooth(pop));
        dab(ctx, art.puff, x, y, r * (1.28 + .62 * Math.sqrt(pop)));
      }
    }
    if (!s.present) light.canvas.style.opacity = ctx.canvas.style.opacity = String(s.fade);
    if (!alive) carry = 1;
    return alive;
  };
}

function makeMist() {
  const veil = tile(384);
  veil.fillStyle = tint(veil.createLinearGradient(-.68, -.7, .65, .73), [
    [0, '#9a76cf'], [.26, '#9a76cf'], [.46, '#c9a7f0'], [.64, '#cfe0fb'], [.8, '#fff6dc'], [1, '#f7b9d3']
  ]);
  veil.fillRect(-1, -1, 2, 2);
  veil.globalCompositeOperation = 'destination-in';
  wash(veil, [[0, '#fff6dc'], [.46, '#fff6dcf5'], [.76, '#fff6dc67'], [1, '#fff6dc00']]);
  return {
    veil: veil.canvas,
    brush: disc([[0, '#f7b9d3'], [.38, '#c9a7f0'], [.62, '#eb8fb5bf'],
      [.8, '#9a76cf45'], [1, '#9a76cf00']])
  };
}

function mist(parent: HTMLElement, w: number, h: number): Render {
  // The luminous path doubles as an eraser.
  const fog = surface(parent, w, h, 'normal', .375);
  const path = surface(parent, w, h, 'overlay', .375);
  path.canvas.style.opacity = '0.36';
  const art = mistArt ||= makeMist();
  const prints = pool(192, {});
  const radius = Math.min(59, w * .065 + 26);
  const step = radius * .24;
  const width = Math.min(1520, w * .85 + 380);
  const height = Math.min(1020, h + 315);
  let next = 0, x = 0, y = 0, last = 0;
  let cx = 0, cy = 0, density = 0, touched = -Infinity;

  function print(px: number, py: number, t: number) {
    const p = prints[next];
    p.x = x = px;
    p.y = y = py;
    last = t;
    p.until = t + 3.35;
    next = (next + 1) % prints.length;
  }

  function wipe(s: Frame) {
    if (!density) {
      cx = s.x;
      cy = s.y;
      print(cx, cy, s.t);
      return;
    }
    const dx = s.x - x, dy = s.y - y;
    let distance = Math.hypot(dx, dy);
    if (distance < step) {
      if (s.tap || s.t - last > .22) print(s.x, s.y, s.t);
      return;
    }
    const ux = dx / distance, uy = dy / distance;
    while (distance >= step) {
      print(x + step * ux, y + step * uy, s.t);
      distance -= step;
    }
  }

  return s => {
    fog.clearRect(0, 0, w, h);
    path.clearRect(0, 0, w, h);
    if (s.present && (s.first || s.tap || s.moving || s.idle < .06)) {
      wipe(s);
      touched = s.t;
    }
    density = clamp(density + s.dt * (s.t - touched < 3.4 ? 1.12 : -.58));
    if (!density) return false;
    if (!s.present) {
      fog.canvas.style.opacity = String(s.fade);
      path.canvas.style.opacity = String(.36 * s.fade);
    }

    const k = 1 - Math.exp(-s.dt / .22);
    cx += (s.x - cx) * k;
    cy += (s.y - cy) * k;
    for (let i = 0; i < prints.length; i++) {
      const p = prints[i];
      if (p.until <= s.t) continue;
      const clear = smooth((p.until - s.t) / 2.25);
      path.globalAlpha = clear;
      dab(path, art.brush, p.x, p.y, radius * (.46 + .54 * clear));
    }

    fog.globalAlpha = smooth(density) * (.34 + .038 * Math.sin(s.elapsed * 1.57));
    fog.drawImage(art.veil, cx - width / 2, cy - height / 2, width, height);
    fog.globalCompositeOperation = 'destination-out';
    fog.globalAlpha = 1;
    fog.drawImage(path.canvas, 0, 0, w, h);
    fog.globalCompositeOperation = 'source-over';
    return true;
  };
}

const effects = { petals, bubbles, mist };
const lag = { petals: .058, bubbles: .049, mist: .032 };

export type ShineName = keyof typeof effects;

export async function shine(stage: HTMLElement, name: ShineName) {
  const images = name === 'petals' ? await loadPetals() : [];
  if (!images) return;
  const s: Frame = {
    present: false, tap: false, first: true, moving: false,
    t: 0, dt: 0, elapsed: 0, idle: 0, fade: 1,
    x: 0, y: 0, tx: 0, ty: 0, dx: 0, dy: 0, distance: 0,
  };
  let render: Render | null = null;
  let w = 0, h = 0, ratio = 0, started = 0, moved = 0, left = 0, frame = 0, previous = 0;
  function wake() {
    if (!frame) frame = requestAnimationFrame(tick);
  }
  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = previous = 0; s.present = s.tap = false;
    render = null; stage.replaceChildren();
  }
  function tick(stamp: number) {
    frame = 0;
    const t = stamp / 1000;
    s.first = !render;
    if (!render) {
      try { render = effects[name](stage, w, h, images ?? []); }
      catch { return stop(); } // Canvas unavailable.
      started = t;
    }
    s.t = t;
    s.dt = previous ? Math.min(.1, Math.max(.001, t - previous)) : 1 / 60;
    previous = t;
    s.elapsed = t - started;
    s.idle = Math.max(0, t - moved);
    s.fade = s.present ? 1 : 1 - smooth((t - left) / .65);
    if (!s.fade) return stop();
    if (s.first) { s.x = s.tx; s.y = s.ty; }
    const k = 1 - Math.exp(-s.dt / lag[name]);
    s.dx = (s.tx - s.x) * k;
    s.dy = (s.ty - s.y) * k;
    s.distance = Math.hypot(s.dx, s.dy);
    s.x += s.dx;
    s.y += s.dy;
    s.moving = Math.hypot(s.tx - s.x, s.ty - s.y) > .1;

    const animating = render(s);
    s.tap = false;
    if (animating || (s.present && s.moving)) wake();
    else if (!s.present) stop();
    else previous = 0;
  }
  function leave() {
    if (!s.present) return;
    if (!render) return stop();
    s.present = s.tap = false;
    left = performance.now() / 1000;
    wake();
  }
  function move(x: number, y: number, tap: boolean) {
    const box = stage.getBoundingClientRect();
    if (!box.width || !box.height) return stop();
    if (!s.present || w !== stage.clientWidth || h !== stage.clientHeight || ratio !== window.devicePixelRatio) {
      stop();
      w = stage.clientWidth; h = stage.clientHeight; ratio = window.devicePixelRatio;
    }
    s.tx = (x - box.left) * w / box.width;
    s.ty = (y - box.top) * h / box.height;
    s.present = true;
    if (tap) s.tap = true;
    moved = performance.now() / 1000;
    wake();
  }
  return { move, leave, stop };
}
