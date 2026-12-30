import { Round, clamp, light, star, ellipse, label, tau, type Pen, type Art } from "./core";
import type { Action } from "./catalog";

type Pose = { x: number; y: number; face: number; air: boolean; run: boolean };
type Shelf = [left: number, right: number, top: number];
type Course = { ledges: Shelf[]; pads: [number, number][]; bridges: Shelf[] };
const courses: Course[] = [
  {
    ledges: [
      [0, 316, 374],
      [658, 960, 374],
    ],
    pads: [[213, 374]],
    bridges: [[312, 662, 374]],
  },
  {
    ledges: [
      [0, 235, 395],
      [268, 404, 304],
      [732, 960, 245],
    ],
    pads: [[333, 304]],
    bridges: [[400, 736, 304]],
  },
  {
    ledges: [
      [0, 205, 378],
      [426, 567, 378],
      [793, 960, 378],
    ],
    pads: [
      [150, 378],
      [503, 378],
    ],
    bridges: [
      [201, 430, 378],
      [563, 797, 378],
    ],
  },
  {
    ledges: [
      [0, 150, 421],
      [181, 289, 345],
      [465, 604, 283],
      [806, 960, 211],
    ],
    pads: [
      [235, 345],
      [542, 283],
    ],
    bridges: [
      [285, 469, 345],
      [600, 810, 283],
    ],
  },
  {
    ledges: [
      [0, 161, 331],
      [333, 443, 331],
      [607, 716, 331],
      [837, 960, 331],
    ],
    pads: [
      [118, 331],
      [386, 331],
      [660, 331],
    ],
    bridges: [
      [157, 337, 331],
      [439, 611, 331],
      [712, 841, 331],
    ],
  },
  {
    ledges: [
      [0, 154, 441],
      [290, 409, 360],
      [535, 665, 292],
      [819, 960, 219],
    ],
    pads: [
      [111, 441],
      [348, 360],
      [596, 292],
    ],
    bridges: [
      [150, 294, 441],
      [405, 539, 360],
      [661, 823, 292],
    ],
  },
];

export class Minute extends Round {
  course = courses[this.level];
  goal = this.course.ledges.at(-1)![2];
  pose: Pose = this.start();
  trace: Pose[] = [];
  echoes: Pose[][] = [];
  counter = 0;
  vy = 0;
  vx = 0;
  grace = 0.08;
  buffer = 0;
  falls = 0;
  shards = this.course.bridges.map(([l, r, y]) => ({ x: (l + r) / 2, y: y - 88, found: false }));
  get status() {
    return Math.ceil(Math.max(0, 60 - this.time)) + "s";
  }
  get metric() {
    return this.echoes.length + " / " + this.course.pads.length + " echoes";
  }
  get onPad() {
    const pad = this.course.pads[this.echoes.length];
    return !!pad && Math.abs(pad[0] - this.pose.x) < 39 && Math.abs(pad[1] - this.pose.y) < 6 && !this.pose.air;
  }
  get ready() {
    return this.echoes.length === this.course.pads.length;
  }
  get hint() {
    if (
      this.echoes.some(
        (track, i) => this.counter < track.length - 1 && this.pose.x > this.course.bridges[i][0] - 85,
      )
    )
      return "Wait for your echo to reach the pad.";
    if (this.ready) return "Go to the golden mailbox. Jump for the bonus stars!";
    if (this.onPad) return "Rewind now! Your echo will stay on this pad.";
    return (
      "Stand on the glowing blue pad" + (this.level > 0 ? " · Jump to higher ledges." : ", then press Rewind.")
    );
  }
  start(): Pose {
    return { x: 52, y: this.course.ledges[0][2], face: 1, run: false, air: false };
  }
  rewind() {
    this.pose = this.start();
    this.trace = [];
    this.counter = 0;
    this.vx = this.vy = this.buffer = 0;
    this.grace = 0.08;
  }
  press(a: Action) {
    super.press(a);
    if (a === "jump") this.buffer = 0.14;
    if (a === "echo") {
      if (!this.onPad) {
        this.say(this.ready ? "All bridges powered. Find the mailbox!" : "Stand on the next blue pad first.");
        return;
      }
      this.echoes.push([...this.trace, { ...this.pose, run: false }]);
      this.burst(this.pose.x, this.pose.y - 15, "#83f7ff");
      this.rewind();
      this.score += 180;
      this.cue("rewind");
      this.say("Echo saved! Follow your past self.");
    }
  }
  tap(x: number, y: number) {
    if (this.onPad && Math.abs(x - this.pose.x) < 80 && Math.abs(y - this.pose.y) < 110) return "echo";
    if (y < this.pose.y - 55) return "jump";
    return x < this.pose.x ? "left" : "right";
  }
  step(dt: number) {
    if (this.time >= 60) {
      this.finish(0, "The clock struck midnight. Save an echo on each blue pad.");
      return;
    }
    const p = this.pose;
    const d = Number(this.held.has("right")) - Number(this.held.has("left"));
    this.vx += (d * 248 - this.vx) * (1 - Math.exp(-(d ? 27 : 34) * dt));
    if (d) p.face = d;
    p.run = !!d;
    if (this.buffer > 0 && this.grace > 0) {
      this.vy = -570;
      this.grace = this.buffer = 0;
      this.cue("jump");
    }
    this.buffer -= dt;
    p.x = clamp(p.x + this.vx * dt, 21, 939);
    const last = p.y;
    this.vy += 1330 * dt;
    p.y += this.vy * dt;
    p.air = true;
    this.grace -= dt;
    const land = ([x1, x2, y]: Shelf) => {
      if (p.x >= x1 - 7 && p.x <= x2 + 7 && last <= y && p.y >= y && this.vy >= 0) {
        p.y = y;
        this.vy = 0;
        p.air = false;
        this.grace = 0.09;
      }
    };
    this.course.ledges.forEach(land);
    this.echoes.forEach((track, i) => {
      if (this.counter >= track.length - 1) land(this.course.bridges[i]);
    });
    // The next island stays sealed until the previous echo is recorded.
    if (!this.ready) {
      const [left] = this.course.bridges[this.echoes.length];
      p.x = Math.min(p.x, left + 6);
    }
    this.shards.forEach((s, i) => {
      if (i < this.echoes.length && !s.found && Math.hypot(p.x - s.x, p.y - 20 - s.y) < 54) {
        s.found = true;
        this.score += 125;
        this.cue("pick");
        this.burst(s.x, s.y);
      }
    });
    if (p.y > 540) {
      this.cue("splash");
      this.falls++;
      this.rewind();
      this.say("Your echoes are safe. Wait for the bridge.");
      return;
    }
    if (this.ready && p.x >= 876 && p.y <= this.goal + 6 && !p.air) {
      const bonus = this.shards.every((s) => s.found);
      this.finish(
        1 + Number(bonus) + Number(!this.falls && this.time < 45),
        "Delivered in " +
          this.time.toFixed(1) +
          "s · " +
          this.shards.filter((s) => s.found).length +
          " of " +
          this.shards.length +
          " stars",
        300 + (60 - this.time) * 8,
      );
      return;
    }
    this.trace.push({ ...p });
    this.counter++;
  }
  paint(c: Pen, { pieces, sprites }: Art) {
    const t = this.reduced ? 0 : this.time;
    for (let i = 0; i < 34; i++) {
      const x = (i * 719) % 947,
        y = 433 + ((i * 113) % 104);
      ellipse(c, x + Math.sin(t + i) * 4, y, 2 + Math.sin(i + t) * 2, 0.8, "#ffeaa784");
    }
    const drawCat = (p: Pose, ghost = false) => {
      c.save();
      c.translate(p.x, p.y);
      c.scale(p.face, 1);
      if (ghost) {
        light(c, 0, -22, 49, "#51ffffd1");
        c.globalAlpha = 0.74;
        c.globalCompositeOperation = "screen";
      }
      if (p.air || (p.run && Math.sin(t * 24) > 0.04)) {
        c.drawImage(sprites, 40, 126, 579, 360, -43, -49, 84, 52);
      } else c.drawImage(sprites, 697, 104, 494, 423, -32, -53 + (p.run ? 2 : Math.sin(t * 3)), 64, 55);
      c.restore();
    };
    this.course.bridges.forEach(([l, r, y], i) => {
      const track = this.echoes[i];
      const open = track && this.counter >= track.length - 1;
      c.save();
      c.translate(l, y);
      if (!open) {
        c.strokeStyle = "#a4e6ffad";
        c.lineWidth = 2;
        c.setLineDash([3, 10]);
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(r - l, 0);
        c.stroke();
      } else {
        const w = r - l;
        const brass = c.createLinearGradient(0, 0, 0, 18);
        brass.addColorStop(0, "#fff0a0");
        brass.addColorStop(0.24, "#b57334");
        brass.addColorStop(0.52, "#79401e");
        brass.addColorStop(1, "#e4a55f");
        for (let x = 0; x < w; x += 24) {
          c.fillStyle = brass;
          c.fillRect(x, 0, Math.min(23, w - x), 14);
          ellipse(c, x + 5, 8, 2, 2, "#fde296");
        }
        c.beginPath();
        c.moveTo(0, 8);
        c.quadraticCurveTo(w * 0.5, 69, w, 8);
        c.lineWidth = 5;
        c.strokeStyle = "#c28e54";
        c.stroke();
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(w, 0);
        c.lineWidth = 3;
        c.strokeStyle = "#a8ffff";
        c.stroke();
      }
      c.restore();
    });
    for (const [l, r, y] of this.course.ledges) {
      c.drawImage(pieces, 0, 244, 625, 294, l - 4, y - 8, r - l + 8, Math.min(144, (r - l) * 0.56 + 24));
    }
    this.course.pads.forEach(([x, y], i) => {
      const picked = i < this.echoes.length;
      const active = i === this.echoes.length;
      ellipse(c, x, y + 1, 38, 8, "#794628");
      ellipse(c, x, y - 3, 37, 8, "#ffd189");
      ellipse(c, x, y - 5, 33, 7, picked || active ? "#43dcff" : "#3a5983");
      if (active) {
        light(c, x, y - 9, 51, "#63e7ffe3");
        for (let j = 0; j < 9; j++) {
          const a = (j * tau) / 9;
          ellipse(c, x + 26 * Math.cos(a), y - 12 - ((t * 28 + 21 * j) % 49), 1.9, 1.9, "#d2ffff");
        }
        const top = y - 80 + Math.sin(t * 4) * 3;
        if (this.onPad) label(c, "Rewind", x, top, "#aeffff", 19);
        else {
          c.beginPath();
          c.moveTo(x - 11, top - 6);
          c.lineTo(x + 11, top - 6);
          c.lineTo(x, top + 7);
          c.closePath();
          c.fillStyle = "#95ffff";
          c.strokeStyle = "#17516a";
          c.lineWidth = 2;
          c.stroke();
          c.fill();
        }
      }
    });
    for (const s of this.shards) if (!s.found) star(c, s.x, s.y, 14 + Math.sin(3 * t + s.x) * 1.6);
    light(c, 893, this.goal - 38, 64, "#ffd98399");
    c.drawImage(sprites, 766, 685, 333, 499, 861, this.goal - 89, 64, 94);
    for (const path of this.echoes) {
      const index = Math.min(this.counter, path.length - 1);
      for (let j = 1; j <= 7; j++) {
        const step = path[index - 12 * j];
        if (step) ellipse(c, step.x, step.y - 8, 4 - j * 0.32, 3 - j * 0.25, "#8cffffcd");
      }
      drawCat(path[index], true);
    }
    drawCat(this.pose);
  }
}
