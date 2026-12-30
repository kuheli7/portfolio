import type { Action } from "./catalog";

export type Pen = CanvasRenderingContext2D;
export type Art = {
  scene: HTMLImageElement;
  sprites: HTMLImageElement;
  pieces: HTMLImageElement;
  buds: HTMLImageElement;
};
export type Cue = "pick" | "mistake" | "jump" | "switch" | "splash" | "rewind" | "win";
export type Point = { x: number; y: number };
export type Outcome = { stars: number; score: number; message: string };
export const tau = Math.PI * 2;
export const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(n, b));
export const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

export function ellipse(c: Pen, x: number, y: number, w: number, h: number, color: string | CanvasGradient) {
  c.beginPath();
  c.ellipse(x, y, w, h, 0, 0, tau);
  c.fillStyle = color;
  c.fill();
}

export function light(c: Pen, x: number, y: number, r: number, color = "#ffce68a8") {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, color.slice(0, 7) + "00");
  ellipse(c, x, y, r, r, g);
}

export function star(c: Pen, x: number, y: number, r: number, angle = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  light(c, 0, 0, r * 2.5);
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i * tau) / 10,
      d = i % 2 ? r * 0.49 : r;
    c.lineTo(Math.sin(a) * d, -Math.cos(a) * d);
  }
  c.closePath();
  c.lineJoin = "round";
  c.lineWidth = 2;
  c.strokeStyle = "#fffbd1";
  c.fillStyle = "#ffcf53";
  c.fill();
  c.stroke();
  ellipse(c, 0, -r * 0.08, r * 0.25, r * 0.28, "#fffee9");
  c.restore();
}

export function label(c: Pen, text: string, x: number, y: number, color = "#fff7dd", size = 18) {
  c.save();
  c.font = "bold " + size + "px Georgia,serif";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.lineJoin = "round";
  c.lineWidth = 4;
  c.strokeStyle = "#201832b0";
  c.strokeText(text, x, y);
  c.fillStyle = color;
  c.fillText(text, x, y);
  c.restore();
}

type Mote = Point & { life: number; dx: number; dy: number; color: string };
export abstract class Round {
  time = 0;
  score = 0;
  result: Outcome | null = null;
  held = new Set<Action>();
  motes: Mote[] = [];
  note = "";
  until = 0;
  constructor(
    public level: number,
    public cue: (type: Cue) => void,
    public reduced = false,
  ) {}
  abstract get hint(): string;
  abstract get metric(): string;
  abstract get status(): string;
  abstract step(dt: number): void;
  abstract paint(c: Pen, art: Art): void;
  press(action: Action) {
    this.held.add(action);
  }
  release(action: Action) {
    this.held.delete(action);
  }
  tap(x: number, y: number): Action | undefined {
    void x;
    void y;
    return undefined;
  }

  tick(dt: number) {
    if (this.result) return;
    this.time += dt;
    this.step(dt);
    if (this.motes.length)
      this.motes = this.motes.filter((p) => {
        p.x += p.dx * dt;
        p.y += p.dy * dt;
        p.dy += 140 * dt;
        p.life -= dt;
        return p.life > 0;
      });
  }
  draw(c: Pen, art: Art) {
    c.save();
    c.drawImage(art.scene, 0, 0, 960, 540);
    this.paint(c, art);
    for (const p of this.motes) {
      c.globalAlpha = Math.min(1, p.life * 3);
      ellipse(c, p.x, p.y, 2.9, 2.9, p.color);
    }
    c.restore();
  }
  burst(x: number, y: number, color = "#ffe18b") {
    if (this.reduced) return;
    for (let i = 0; i < 18; i++) {
      const a = i * 2.4,
        speed = 45 + Math.random() * 99;
      this.motes.push({
        x,
        y,
        dx: Math.sin(a) * speed,
        dy: Math.cos(a) * speed - 35,
        life: 0.42 + Math.random() * 0.35,
        color,
      });
    }
  }
  say(note: string, seconds = 1.5) {
    this.note = note;
    this.until = this.time + seconds;
  }
  finish(stars: number, message: string, bonus = 0) {
    if (this.result) return;
    this.score += Math.max(0, Math.round(bonus));
    this.result = { stars, score: this.score, message };
    this.cue(stars ? "win" : "mistake");
  }
}
