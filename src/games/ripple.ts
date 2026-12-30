import type { Action } from "./catalog";
import { Round, clamp, dist, light, star, ellipse, tau, type Art, type Pen, type Point } from "./core";

// Positions are waterline coordinates. A wave pushes outwards from its origin.
const courses = [
  [
    [285, 342],
    [470, 255],
    [664, 173],
  ],
  [
    [258, 162],
    [514, 363],
    [731, 238],
  ],
  [
    [222, 234],
    [460, 100],
    [714, 395],
  ],
  [
    [345, 403],
    [424, 108],
    [704, 284],
  ],
  [
    [151, 118],
    [590, 225],
    [805, 407],
  ],
  [
    [382, 80],
    [522, 411],
    [787, 195],
  ],
];
const lilies = [
  [
    [210, 162, 65],
    [670, 382, 74],
  ],
  [
    [300, 303, 57],
    [530, 146, 74],
    [822, 376, 50],
  ],
  [
    [354, 318, 66],
    [585, 218, 69],
    [808, 255, 52],
    [158, 92, 47],
  ],
  [
    [254, 244, 68],
    [524, 298, 56],
    [649, 126, 57],
    [821, 371, 58],
  ],
  [
    [306, 167, 71],
    [411, 362, 59],
    [701, 190, 52],
    [703, 330, 48],
  ],
  [
    [237, 155, 57],
    [350, 302, 55],
    [510, 154, 65],
    [666, 350, 66],
    [814, 289, 46],
  ],
];
const eddies = [
  [],
  [],
  [],
  [[490, 214]],
  [
    [270, 293],
    [780, 260],
  ],
  [
    [383, 187],
    [550, 300],
    [676, 117],
  ],
];
const arch = { x: 850, y: 80 };

export class Ripple extends Round {
  boat = { x: 113, y: 403 };
  vx = 0;
  vy = 0;
  face = 1;
  strokes = 0;
  stars = courses[this.level].map(([x, y]) => ({ x, y, found: false }));
  waves: (Point & { age: number; radius: number })[] = [];
  wake: (Point & { life: number })[] = [];
  lock = 0;
  get gathered() {
    return this.stars.filter((s) => s.found).length;
  }
  get metric() {
    return this.gathered + " / 3 stars";
  }
  get status() {
    return this.strokes + " waves";
  }
  get par() {
    return [7, 11, 13, 15, 16, 18][this.level];
  }
  get hint() {
    if (this.gathered === 3) return "The gate is open! Sail into the light.";
    if (this.time < 5 && !this.strokes) return "Tap behind the boat to make a wave.";
    return this.level >= 3
      ? "Steer around the whirlpools. Aim for " + this.par + " waves."
      : "Collect the stars in " + this.par + " waves for a perfect trip.";
  }
  tap(x: number, y: number) {
    const dx = this.boat.x - x,
      dy = this.boat.y - y;
    const d = Math.hypot(dx, dy);
    if (d < 20) this.calm();
    else this.push(dx / d, dy / d, x, y);
    return undefined;
  }
  press(a: Action) {
    super.press(a);
    if (a === "brake") this.calm();
    const dx = Number(a === "right") - Number(a === "left"),
      dy = Number(a === "down") - Number(a === "up");
    if (dx || dy) this.push(dx, dy, this.boat.x - dx * 74, this.boat.y - dy * 74);
  }
  calm() {
    this.vx *= 0.09;
    this.vy *= 0.09;
    this.waves.push({ ...this.boat, age: 0, radius: 78 });
    this.cue("splash");
  }
  push(dx: number, dy: number, x: number, y: number) {
    if (this.lock > this.time) return;
    this.lock = this.time + 0.12;
    this.strokes++;
    this.vx = this.vx * 0.48 + dx * 342;
    this.vy = this.vy * 0.48 + dy * 342;
    this.waves.push({ x, y, age: 0, radius: 155 });
    this.burst(x, y, "#a7f7f9");
    this.cue("splash");
  }
  step(dt: number) {
    const b = this.boat;
    for (const [x, y] of eddies[this.level]) {
      const dx = b.x - x,
        dy = b.y - y,
        d = Math.max(8, Math.hypot(dx, dy));
      const f = (Math.max(0, 1 - d / 130) * 355) / d;
      this.vx -= (dy + dx * 0.29) * f * dt;
      this.vy += (dx - dy * 0.29) * f * dt;
    }
    const friction = Math.exp(-1.39 * dt);
    this.vx *= friction;
    this.vy *= friction;
    if (Math.abs(this.vx) > 20) this.face = Math.sign(this.vx);
    b.x += this.vx * dt;
    b.y += this.vy * dt;
    if (b.x < 48 || b.x > 912) this.vx *= -0.52;
    if (b.y < 68 || b.y > 492) this.vy *= -0.52;
    b.x = clamp(b.x, 48, 912);
    b.y = clamp(b.y, 68, 492);
    for (const [x, y, r] of lilies[this.level]) {
      const dx = b.x - x,
        dy = b.y - y,
        d = Math.max(0.001, Math.hypot(dx, dy));
      if (d < r + 22) {
        b.x = x + (dx * (r + 22)) / d;
        b.y = y + (dy * (r + 22)) / d;
        const dot = Math.min(0, this.vx * dx + this.vy * dy) / (d * d);
        this.vx -= 1.47 * dot * dx;
        this.vy -= 1.47 * dot * dy;
        if (dot * d < -65) this.waves.push({ ...b, age: 0, radius: 80 });
      }
    }
    for (const s of this.stars)
      if (!s.found && dist(b, s) < 48) {
        s.found = true;
        this.score += 120;
        this.burst(s.x, s.y);
        this.cue("pick");
      }
    if (this.gathered === 3 && dist(arch, b) < 54) {
      this.finish(
        this.strokes <= this.par ? 3 : this.strokes <= this.par + 6 ? 2 : 1,
        this.strokes + " waves to the arch. Par is " + this.par + ".",
        Math.max(90, 660 - this.strokes * 22),
      );
    }
    this.waves = this.waves.filter((w) => (w.age += dt) < 1.15);
    this.wake = this.wake.filter((p) => (p.life -= dt) > 0);
    if (
      !this.reduced &&
      Math.hypot(this.vx, this.vy) > 12 &&
      (!this.wake.length || dist(this.wake[this.wake.length - 1], b) > 6)
    )
      this.wake.push({ ...b, life: 0.76 });
  }
  paint(c: Pen, { pieces, sprites }: Art) {
    const t = this.reduced ? 0 : this.time,
      b = this.boat;
    c.save();
    for (let i = 0; i < 112; i++) {
      const x = 30 + ((i * 257) % 900),
        y = 75 + ((i * 73) % 405);
      c.globalAlpha = 0.12 + 0.095 * Math.sin(i + t * 2);
      ellipse(c, x + 5 * Math.sin(t + i), y, 3 + 6 * Math.abs(Math.sin(t * 0.9 + i)), 0.85, "#89e5ea");
    }
    c.restore();
    for (const [x, y] of eddies[this.level]) {
      c.save();
      c.translate(x, y);
      c.scale(1, 0.7);
      c.rotate(t * 2);
      light(c, 0, 0, 70, "#02082dca");
      for (let j = 0; j < 3; j++) {
        c.rotate(tau / 3);
        c.beginPath();
        for (let i = 0; i < 75; i++) c.lineTo(Math.sin(i * 0.07) * i * 0.9, Math.cos(i * 0.07) * i * 0.9);
        c.strokeStyle = "#b3c5ff9c";
        c.lineWidth = 2;
        c.stroke();
      }
      c.restore();
    }
    for (const [x, y, r] of lilies[this.level]) {
      ellipse(c, x, y + 9, r, r * 0.64, "#082c39b0");
      c.drawImage(pieces, 630, 110, 620, 478, x - r - 3, y - r * 0.91 + Math.sin(t + x) * 2, 2 * r + 6, 1.55 * r);
    }
    for (const w of this.waves) {
      for (let i = 0; i < 3; i++) {
        const age = w.age - i * 0.13;
        if (age <= 0) continue;
        const r = w.radius * age;
        c.beginPath();
        c.ellipse(w.x, w.y, r, r * 0.64, 0, 0, tau);
        c.strokeStyle = "rgba(170,248,255," + Math.max(0, (1 - w.age / 1.15) * 0.82) + ")";
        c.lineWidth = 2.7 - age * 1.6;
        c.stroke();
      }
    }
    for (const w of this.wake)
      ellipse(c, w.x, w.y, 23 - 14 * w.life, 4, "rgba(174,252,246," + w.life * 0.32 + ")");
    for (const s of this.stars)
      if (!s.found) {
        ellipse(c, s.x, s.y + 9, 14, 2, "#f7cf6b99");
        star(c, s.x, s.y - 7 + Math.sin(t * 3 + s.x) * 3, 17, Math.sin(t) * 0.16);
      }
    if (this.gathered === 3) {
      light(c, 850, 74, 76, "#fff5acfa");
      for (let i = 0; i < 8; i++)
        star(
          c,
          850 + Math.cos((i * tau) / 8) * 42,
          72 + Math.sin((i * tau) / 8) * 29,
          4 + Math.sin(t * 4 + i) * 2,
        );
    } else
      for (let i = 0; i < 3; i++) {
        ellipse(c, 829 + i * 21, 79, 9, 9, "#112a38de");
        if (this.stars[i].found) star(c, 829 + i * 21, 79, 7);
        else ellipse(c, 829 + i * 21, 79, 4, 4, "#f4d49c77");
      }
    c.save();
    c.translate(b.x, b.y);
    for (let i = 0; i < 6; i++) ellipse(c, Math.sin(t * 4 + i) * 4, 5 + i * 4, 32 - i * 4, 1.6, "#ffdc8b61");
    c.scale(this.face, 1);
    c.rotate(0.046 * Math.sin(3 * t) + this.vy * 0.00026);
    light(c, 0, -12, 59, "#ffcb615c");
    c.drawImage(sprites, 33, 675, 555, 525, -46, -81 + Math.sin(t * 3) * 2, 92, 87);
    c.restore();
    if (!this.strokes && this.time < 6) {
      const r = 15 + 9 * Math.sin(t * 3);
      c.beginPath();
      c.ellipse(62, 438, r, r * 0.7, 0, 0, tau);
      c.strokeStyle = "#ffedab";
      c.lineWidth = 2;
      c.stroke();
      ellipse(c, 62, 438, 5, 5, "#fff7bf");
    }
  }
}
