import { Round, ellipse, light, label, tau, clamp, type Pen, type Art } from "./core";
import type { Action } from "./catalog";

type Letter = { x: number; seal: number; lane: number; express: boolean };
const destinations = [169, 265, 362];
const colors = ["#fbbe3e", "#81c7ff", "#ff809c"];
const wax = ["#b0620e", "#3155ac", "#be3756"];
const A = 315,
  B = 570,
  end = 846;

function pathY(x: number, lane: number) {
  const u = clamp((x - A) / 222, 0, 1),
    v = clamp((x - B) / 209, 0, 1);
  const y = 249 + (lane === 0 ? -80 : 62) * u * u * (3 - 2 * u);
  return lane > 0 ? y + (destinations[lane] - 311) * v * v * (3 - 2 * v) : y;
}
function seal(c: Pen, x: number, y: number, s: number, r: number) {
  c.save();
  c.translate(x, y);
  c.scale(r / 20, r / 20);
  ellipse(c, 0, 0, 21, 21, "#ffda83");
  const g = c.createLinearGradient(0, -20, 0, 20);
  g.addColorStop(0, colors[s]);
  g.addColorStop(1, wax[s]);
  ellipse(c, 0, 0, 19, 19, g);
  c.fillStyle = "#fff7cb";
  c.beginPath();
  if (s === 0) {
    for (let i = 0; i < 24; i++) {
      const r = i % 2 ? 9 : 15;
      c.lineTo(r * Math.cos((i * tau) / 24), r * Math.sin((i * tau) / 24));
    }
  } else if (s === 1) {
    c.arc(0, 0, 13, -1.44, 1.44, true);
    c.bezierCurveTo(-10, 8, -10, -8, 1.7, -12.9);
  } else {
    c.moveTo(0, 12);
    c.bezierCurveTo(-27, -5, -8, -18, 0, -7);
    c.bezierCurveTo(8, -18, 27, -5, 0, 12);
  }
  c.fill();
  c.restore();
}

export class Post extends Round {
  sun = true;
  moon = true;
  letters: Letter[] = [];
  queue: number[] = [];
  total = 8 + this.level * 2;
  sorted = 0;
  lives = 3;
  streak = 0;
  longest = 0;
  slow = 0;
  charges = 2;
  distance = 0;
  flash = [0, 0, 0];
  speed = 95 + this.level * 24;
  gap = 201 - this.level * 11;
  get metric() {
    return this.sorted + " / " + this.total + " sent";
  }
  get status() {
    return "♥".repeat(this.lives) + "♡".repeat(3 - this.lives) + "  ·  " + this.charges + " slows";
  }
  get hint() {
    if (this.level === 0 && this.sorted < 2) return "A chooses sun or B. B chooses moon or heart.";
    return this.slow > 0
      ? "Time slowed! Set the next switch."
      : this.streak +
          " in a row · " +
          (this.level > 2 ? "Gold trails mean express mail." : "Five in a row earns slow time.");
  }
  constructor(...args: ConstructorParameters<typeof Round>) {
    super(...args);
    const first = this.level === 0 ? [0, 1, 2, 0] : [];
    while (first.length < this.total) {
      const n = Math.floor(Math.random() * 3);
      if (n !== first.at(-1) || n !== first.at(-2)) first.push(n);
    }
    this.queue = first;
    this.spawn();
  }
  spawn() {
    const seal = this.queue.shift();
    if (seal !== undefined)
      this.letters.push({ seal, x: 96, lane: -1, express: this.level >= 3 && this.queue.length % 4 === 1 });
  }
  tap(x: number, y: number) {
    if (y > 412 && x < 440) return "slow";
    if (x < 455) return "a";
    return "b";
  }
  press(a: Action) {
    super.press(a);
    if (a === "a") this.sun = !this.sun;
    if (a === "b") this.moon = !this.moon;
    if (a === "a" || a === "b") this.cue("switch");
    if (a === "slow" && this.charges > 0 && this.slow <= 0) {
      this.slow = 3;
      this.charges--;
      this.cue("rewind");
    }
  }
  step(dt: number) {
    this.slow = Math.max(0, this.slow - dt);
    const dx = dt * this.speed * (this.slow > 0 ? 0.36 : 1);
    this.distance += dx;
    if (this.queue.length && this.letters.at(-1)!.x > 96 + this.gap) this.spawn();
    for (const letter of this.letters) {
      const before = letter.x;
      // Express envelopes get their boost once they are past the last lever.
      letter.x += dx * (letter.express && letter.x > B ? 1.55 : 1);
      if (before < A && letter.x >= A) letter.lane = this.sun ? 0 : 3;
      if (before < B && letter.x >= B && letter.lane === 3) letter.lane = this.moon ? 1 : 2;
      if (letter.x >= end) {
        const correct = letter.lane === letter.seal;
        this.sorted++;
        this.streak = correct ? this.streak + 1 : 0;
        this.longest = Math.max(this.longest, this.streak);
        this.flash[letter.lane] = this.time + 0.45;
        this.burst(end, destinations[letter.lane], correct ? "#ffdb8e" : "#ff6092");
        if (correct) {
          this.score += (letter.express ? 160 : 100) + Math.min(10, this.streak - 1) * 15;
          this.cue("pick");
          if (this.streak % 5 === 0) {
            this.charges++;
            this.say("Perfect streak! +1 slow time.");
          }
        } else {
          this.lives--;
          this.cue("mistake");
          this.say("Wrong seal! Watch the next switch.");
        }
        if (this.lives === 0) {
          this.finish(0, "Three lost letters. Try slowing the belts before a tricky pair.");
          return;
        }
        if (this.sorted === this.total)
          this.finish(
            this.lives,
            "Best streak of " + this.longest + " · " + (this.total - 3 + this.lives) + " matched",
            this.charges * 30,
          );
      }
    }
    this.letters = this.letters.filter((l) => l.x < end);
  }
  paint(c: Pen, { pieces }: Art) {
    const belt = (x1: number, x2: number, lane: number, active: boolean) => {
      c.beginPath();
      for (let x = x1; x <= x2; x++) c.lineTo(x, pathY(x, lane));
      for (const [w, color] of [
        [38, "#14232b"],
        [33, active ? "#f1be66" : "#855830"],
        [28, "#462b1d"],
        [22, active ? "#a5642a" : "#644934"],
      ] as const) {
        c.lineWidth = w;
        c.strokeStyle = color;
        c.stroke();
      }
      c.save();
      c.lineWidth = 17;
      c.setLineDash([6, 7]);
      c.lineDashOffset = this.reduced ? 0 : -this.distance;
      c.strokeStyle = active ? "#f8ce82" : "#a88a60";
      c.stroke();
      c.restore();
      c.lineWidth = 3;
      c.strokeStyle = active ? "#fff3b8" : "#56331d";
      c.stroke();
      if (active) {
        for (let x = x1 + 74; x < x2 - 35; x += 98) {
          c.save();
          c.translate(x, pathY(x, lane));
          c.rotate(Math.atan((pathY(x + 1, lane) - pathY(x - 1, lane)) * 0.5));
          c.beginPath();
          c.moveTo(-5, -7);
          c.lineTo(4, 0);
          c.lineTo(-5, 7);
          c.lineWidth = 5;
          c.strokeStyle = "#884318";
          c.stroke();
          c.lineWidth = 2.5;
          c.strokeStyle = "#fff9d8";
          c.stroke();
          c.restore();
        }
      }
    };
    belt(77, A, 0, true);
    belt(A, end, 0, this.sun);
    belt(A, B, 3, !this.sun);
    belt(B, end, 1, this.moon);
    belt(B, end, 2, !this.moon);
    destinations.forEach((y, s) => {
      const x = end + 5;
      c.save();
      c.translate(x, y);
      const g = c.createLinearGradient(0, -37, 0, 36);
      g.addColorStop(0, "#ffdf97");
      g.addColorStop(0.52, "#8b4c1a");
      g.addColorStop(1, "#eab065");
      c.beginPath();
      c.roundRect(-55, -37, 110, 74, [24, 24, 10, 10]);
      c.fillStyle = g;
      c.fill();
      c.beginPath();
      c.roundRect(-50, -32, 100, 64, [21, 21, 8, 8]);
      c.fillStyle = "#282337";
      c.fill();
      light(c, 0, 0, 47, colors[s] + "9c");
      seal(c, 0, 0, s, 26);
      if (this.time < this.flash[s]) light(c, 0, 0, 66, "#fffeb8f0");
      c.restore();
    });
    const lever = (x: number, y: number, up: boolean, key: string) => {
      c.save();
      c.translate(x, y);
      const d = up ? -1 : 1;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(23, d * 42);
      c.lineCap = "round";
      c.strokeStyle = "#6b3c24";
      c.lineWidth = 16;
      c.stroke();
      c.strokeStyle = "#ffd385";
      c.lineWidth = 12;
      c.stroke();
      c.strokeStyle = "#b43637";
      c.lineWidth = 8;
      c.stroke();
      ellipse(c, 23, d * 42, 13, 13, "#ffdf86");
      ellipse(c, 23, d * 42, 10, 10, "#bb2835");
      ellipse(c, 20, d * 42 - 4, 4, 3, "#ffb398");
      light(c, 0, 0, 40, "#ffbf5596");
      ellipse(c, 0, 0, 27, 27, "#884f2e");
      ellipse(c, 0, 0, 25, 25, "#fcdc90");
      ellipse(c, 0, 0, 21, 21, "#60273b");
      label(c, key, 0, 1, "#fff4ca", 24);
      c.restore();
    };
    lever(A, 249, this.sun, "A");
    lever(B, 311, this.moon, "B");
    for (const l of this.letters) {
      const y = pathY(l.x, l.lane) - 5;
      if (l.express) light(c, l.x - 24, y, 55);
      c.save();
      c.translate(l.x, y);
      c.rotate((pathY(l.x + 1, l.lane) - pathY(l.x - 1, l.lane)) * 0.27);
      const near = Math.min(Math.abs(l.x - A), l.lane === 0 ? 999 : Math.abs(l.x - B));
      if (near < 53) c.translate(0, (-29 * (1 + Math.cos((Math.PI * near) / 53))) / 2);
      c.drawImage(pieces, 630, 780, 620, 325, -51, -26, 102, 54);
      seal(c, 0, 1, l.seal, 16);
      c.restore();
    }
    if (this.queue.length) {
      label(c, "Next", 100, 164, "#fff0c0", 15);
      seal(c, 100, 195, this.queue[0], 18);
    }
    if (this.slow > 0) {
      c.fillStyle = "#a5dfff25";
      c.fillRect(0, 0, 960, 540);
      light(c, 334, 445, 65, "#b3f3ffff");
    }
  }
}
