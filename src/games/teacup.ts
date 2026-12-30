import { Round, clamp, light, tau, type Pen, type Art } from "./core";

const gardens = [
  [
    [167, 621],
    [338, 790],
    [168, 610],
    [395, 782],
  ],
  [
    [220, 615],
    [280, 738],
    [135, 670],
    [450, 812],
  ],
  [
    [156, 626],
    [367, 758],
    [208, 576],
    [366, 740],
  ],
  [
    [245, 672],
    [274, 760],
    [172, 620],
    [480, 718],
  ],
  [
    [166, 586],
    [358, 690],
    [226, 672],
    [400, 787],
  ],
  [
    [204, 650],
    [302, 737],
    [214, 619],
    [445, 702],
  ],
];
const direction = (i: number) => (i % 2 ? -1 : 1);

export class Teacup extends Round {
  rows = gardens[this.level];
  flowers = this.rows.map(([a, b], i) => a + (b - a) * (i % 2 ? 0.31 : 0.69));
  bloom = [false, false, false, false];
  row = 0;
  x = this.rows[0][0] + 46;
  y = 0;
  vx = 0;
  vy = 0;
  tilt = 0;
  airborne = false;
  misses = 0;
  grace = 0;
  get limit() {
    return 55 - this.level * 3;
  }
  get status() {
    return Math.ceil(Math.max(0, this.limit - this.time)) + "s";
  }
  get metric() {
    return this.bloom.filter(Boolean).length + " / 4 blooms";
  }
  get hint() {
    if (this.level > 1 && this.row === this.beeRow) return "Hold Brake near the bee to slip past safely.";
    if (this.bloom[this.row])
      return this.row === 3
        ? "Roll off the left tip into the cup."
        : "Go off the " + (this.row % 2 ? "left" : "right") + " tip. Brake to land.";
    return (this.row % 2 ? "Tilt left" : "Tilt right") + " to touch the pink flower.";
  }
  get beeRow() {
    return (this.level % 3) + 1;
  }
  get beeX() {
    return this.flowers[this.beeRow] + direction(this.beeRow) * 58 * Math.sin(this.time * 2.1);
  }
  get beeY() {
    return this.surface(this.beeRow) - 32 + 16 * Math.cos(this.time * 3.7);
  }
  surface(i: number) {
    return 97 + i * 86;
  }
  tap(x: number) {
    return Math.abs(x - 480) < 72 ? "brake" : x < 480 ? "left" : "right";
  }
  resetDrop() {
    this.misses++;
    this.cue("mistake");
    this.say("A fresh drop on the same leaf.");
    this.vx = this.vy = this.tilt = 0;
    this.airborne = false;
    const [a, b] = this.rows[this.row];
    this.x = this.row % 2 ? b - 47 : a + 47;
    this.y = this.surface(this.row) - 16;
  }
  step(dt: number) {
    if (this.time >= this.limit) {
      this.finish(0, "The morning dew evaporated. Try braking just before a drop.");
      return;
    }
    const sign = Number(this.held.has("right")) - Number(this.held.has("left"));
    const braking = this.held.has("brake");
    this.tilt += ((braking ? 0 : sign * 0.099) - this.tilt) * (1 - Math.exp(-dt * 10));
    this.vx += this.tilt * (this.airborne ? 2400 : 6900) * dt;
    this.vx = clamp(this.vx, -320, 320) * Math.exp(-dt * (braking ? 12 : this.airborne ? 0.45 : 1.45));
    this.x += this.vx * dt;
    const i = this.row,
      [a, b] = this.rows[i];
    if (!this.airborne) {
      this.y = this.surface(i) - 16;
      if (!this.bloom[i] && Math.abs(this.x - this.flowers[i]) < 24) {
        this.bloom[i] = true;
        this.score += 150;
        this.cue("pick");
        this.burst(this.x, this.y, "#fff4ab");
      }
      if (
        this.level >= 2 &&
        i === this.beeRow &&
        this.time > this.grace &&
        !braking &&
        Math.hypot(this.x - this.beeX, this.y - this.beeY) < 27
      ) {
        this.grace = this.time + 1.4;
        this.vx = -direction(i) * 195;
        this.misses++;
        this.say("Hold Brake to pass the bee.");
        this.cue("mistake");
      }
      if ((i % 2 === 0 && this.x < a) || (i % 2 === 1 && this.x > b)) {
        this.x = clamp(this.x, a, b);
        this.vx *= -0.38;
      }
      if (this.x < a || this.x > b) {
        if (!this.bloom[i]) {
          this.resetDrop();
          return;
        }
        this.airborne = true;
        this.vy = 20;
      }
    } else {
      this.vy += 1220 * dt;
      this.y += this.vy * dt;
      if (i === 3) {
        if (this.y >= 410) {
          if (this.x < 215 || this.x > 695) this.resetDrop();
          else
            this.finish(
              1 + Number(this.time < 32) + Number(!this.misses && this.time < 20),
              "Four flowers in " + this.time.toFixed(1) + "s · " + this.misses + " stumbles",
              400 - this.time * 6 - this.misses * 40,
            );
        }
      } else if (this.y >= this.surface(i + 1) - 16) {
        const [l, r] = this.rows[i + 1];
        if (this.x < l - 6 || this.x > r + 6) this.resetDrop();
        else {
          this.row++;
          this.airborne = false;
          this.vy = 0;
          this.vx *= 0.34;
          this.x = clamp(this.x, l + 1, r - 1);
          this.burst(this.x, this.y, "#dcfaff");
          this.cue("splash");
        }
      }
    }
  }
  paint(c: Pen, { pieces, scene, buds }: Art) {
    const t = this.reduced ? 0 : this.time;
    c.save();
    // Keep a little overscan behind the tipping cup.
    c.translate(480, 270);
    c.rotate(this.tilt * (this.reduced ? 0.1 : 0.68));
    c.translate(-480, -270);
    c.drawImage(scene, -64, -37, 1088, 614);
    for (let k = 0; k < 22; k++) {
      const x = 70 + ((k * 321) % 820),
        y = 45 + ((k * 67) % 400);
      light(c, x, y + 4 * Math.sin(t + k), 6, "#fffbcdcf");
    }
    this.rows.forEach(([a, b], i) => {
      const y = this.surface(i),
        dir = direction(i);
      const base = dir === 1 ? a : b;
      c.save();
      c.translate(base, y);
      c.scale(dir, 1);
      c.beginPath();
      c.moveTo(26, 2);
      c.bezierCurveTo(-65, 86, 48, 400 - y, 157, 420 - y);
      c.strokeStyle = "#55752d";
      c.lineWidth = 4;
      c.stroke();
      for (let k = 0; k < 3; k++) {
        c.save();
        c.translate(7 + 7 * k, 28 + k * 12);
        c.rotate(0.85 + k * 0.8);
        c.drawImage(pieces, 7, 830, 612, 205, -62, -10, 66, 18);
        c.restore();
      }
      c.restore();
      c.save();
      c.translate(base, y);
      c.scale(dir, 1);
      c.drawImage(buds, 0, 121, 1536, 345, -6, -3, b - a + 12, 57);
      c.restore();
      const fx = this.flowers[i],
        fy = y - 14;
      const size = this.bloom[i] ? 52 : 35 + Math.sin(t * 3 + i) * 2;
      light(c, fx, fy, 38, this.bloom[i] ? "#ffe29dbb" : "#fff6a9f5");
      c.drawImage(buds, 22, 470, 560, 504, fx - size / 2, fy - size * 0.45, size, size * 0.9);
      if (this.bloom[i]) light(c, fx, fy, 12, "#fffcd6");
      if (i === this.row && this.bloom[i]) {
        const tx = dir === 1 ? b : a;
        c.beginPath();
        c.moveTo(tx - 9, y + 29);
        c.lineTo(tx, y + 39);
        c.lineTo(tx + 9, y + 29);
        c.strokeStyle = "#74572d";
        c.lineWidth = 6;
        c.stroke();
        c.strokeStyle = "#fff2aa";
        c.lineWidth = 3;
        c.stroke();
      }
    });
    if (this.level >= 2) c.drawImage(buds, 1070, 500, 459, 389, this.beeX - 22, this.beeY - 26, 48, 40);
    const x = this.x,
      y = this.y || this.surface(0) - 16;
    light(c, x, y, 32, "#f1feffb0");
    c.drawImage(buds, 607, 506, 439, 417, x - 20, y - 19, 40, 38);
    if (this.held.has("brake")) {
      c.beginPath();
      c.arc(x, y, 21, 0, tau);
      c.strokeStyle = "#5287a9";
      c.stroke();
    }
    c.restore();
  }
}
