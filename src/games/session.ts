import { Effects } from "./audio";
import { type Action, type GameId, games, book, remember, type RecordBook } from "./catalog";
import type { Art, Outcome, Round } from "./core";
import { Minute } from "./minute";
import { Teacup } from "./teacup";
import { Ripple } from "./ripple";
import { Post } from "./post";

const engines = { minute: Minute, teacup: Teacup, ripple: Ripple, post: Post };
type Phase = "loading" | "ready" | "playing" | "paused" | "over" | "failed";
export type Display = {
  phase: Phase;
  level: number;
  metric: string;
  status: string;
  hint: string;
  score: number;
  result: Outcome | null;
  muted: boolean;
  records: RecordBook;
};

const keys: Record<GameId, Record<string, Action>> = {
  minute: {
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right",
    Space: "jump",
    ArrowUp: "jump",
    KeyW: "jump",
    KeyR: "echo",
  },
  teacup: { ArrowLeft: "left", ArrowRight: "right", KeyA: "left", KeyD: "right", Space: "brake" },
  ripple: { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down", Space: "brake" },
  post: { KeyA: "a", KeyB: "b", Digit1: "a", Digit2: "b", Space: "slow" },
};

async function picture(id: string) {
  const image = new Image();
  image.src = "/games/" + id + ".webp";
  await image.decode();
  return image;
}

// A single session owns the clock, input and effects. Physics always runs at 120 Hz,
// independently of the monitor's refresh rate or the size of the canvas on screen.
export class Session {
  effects = new Effects();
  phase: Phase = "loading";
  records: RecordBook;
  round: Round;
  art?: Art;
  frame = 0;
  previous = 0;
  remainder = 0;
  private latest?: Display;
  private disposed = false;
  private pointers = new Map<number, Action>();
  private ctx: CanvasRenderingContext2D;
  constructor(
    public id: GameId,
    public canvas: HTMLCanvasElement,
    public render: (d: Display) => void,
  ) {
    this.ctx = canvas.getContext("2d", { alpha: false })!;
    this.ctx.setTransform(canvas.width / 960, 0, 0, canvas.height / 540, 0, 0);
    this.ctx.imageSmoothingQuality = "high";
    this.records = book(id);
    try {
      this.effects.muted = localStorage.getItem("kuheli.games.quiet") === "1";
    } catch {}
    const first = games[id].levels.findIndex((_, i) => !this.records[i]?.stars);
    this.round = this.create(Math.max(0, first));
    window.addEventListener("keydown", this.down);
    window.addEventListener("keyup", this.up);
    window.addEventListener("blur", this.blur);
    document.addEventListener("visibilitychange", this.visibility);
    this.load();
  }
  private create(level: number) {
    return new engines[this.id](level, this.effects.play, matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  private async load() {
    try {
      const scene = picture(this.id);
      const [bg, sprites, pieces, buds] = await Promise.all([
        scene,
        ["minute", "ripple"].includes(this.id) ? picture("sprites") : scene,
        picture("pieces"),
        this.id === "teacup" ? picture("buds") : scene,
      ]);
      if (this.disposed) return;
      this.art = { scene: bg, sprites, pieces, buds };
      this.phase = "ready";
      this.paint();
    } catch {
      if (this.disposed) return;
      this.phase = "failed";
      this.publish();
    }
  }
  private publish() {
    const r = this.round;
    const data: Display = {
      phase: this.phase,
      level: r.level,
      score: r.score,
      metric: r.metric,
      status: r.status,
      hint: r.until > r.time ? r.note : r.hint,
      result: r.result,
      records: this.records,
      muted: this.effects.muted,
    };
    const last = this.latest;
    if (!last || (Object.keys(data) as (keyof Display)[]).some((k) => last[k] !== data[k])) {
      this.latest = data;
      this.render(data);
    }
  }
  private paint() {
    if (this.art) this.round.draw(this.ctx, this.art);
    this.publish();
  }
  private loop = (now: number) => {
    if (this.disposed || this.phase !== "playing") return;
    this.remainder += this.previous ? Math.min(0.1, (now - this.previous) * 0.001) : 0;
    this.previous = now;
    while (this.remainder >= 1 / 120) {
      this.round.tick(1 / 120);
      this.remainder -= 1 / 120;
    }
    const result = this.round.result;
    if (result) {
      this.phase = "over";
      this.clear();
      if (result.stars) {
        const old = this.records[this.round.level];
        this.records = this.records.slice();
        this.records[this.round.level] = {
          score: Math.max(result.score, old?.score || 0),
          stars: Math.max(result.stars, old?.stars || 0),
        };
        remember(this.id, this.records);
      }
    } else this.frame = requestAnimationFrame(this.loop);
    this.paint();
  };
  mute() {
    this.effects.muted = !this.effects.muted;
    if (!this.effects.muted) this.effects.enable();
    try {
      localStorage.setItem("kuheli.games.quiet", this.effects.muted ? "1" : "0");
    } catch {}
    this.publish();
  }
  play() {
    if (!this.art || !(this.phase === "ready" || this.phase === "paused")) return;
    this.effects.enable();
    this.phase = "playing";
    this.previous = 0;
    this.frame = requestAnimationFrame(this.loop);
    this.canvas.focus({ preventScroll: true });
    this.publish();
  }
  pause() {
    if (this.phase !== "playing") return;
    this.phase = "paused";
    cancelAnimationFrame(this.frame);
    this.clear();
    this.publish();
  }
  level(index: number, auto = false) {
    if (!this.art) return;
    cancelAnimationFrame(this.frame);
    this.clear();
    this.round = this.create(index);
    this.phase = "ready";
    this.remainder = 0;
    if (auto) this.play();
    this.paint();
  }
  private clear() {
    this.pointers.clear();
    this.round.held.clear();
  }
  private blur = () => this.pause();
  private visibility = () => {
    if (document.hidden) this.pause();
  };
  private down = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.altKey || e.metaKey || e.target instanceof HTMLSelectElement) return;
    if (e.target instanceof HTMLButtonElement && (e.code === "Enter" || e.code === "Space")) return;
    if (e.code === "Escape" || e.code === "KeyP") {
      if (!e.repeat) {
        if (this.phase === "paused") this.play();
        else this.pause();
      }
      return;
    }
    if (e.code === "Enter" && this.phase !== "playing" && !(e.target instanceof HTMLAnchorElement)) {
      if (e.repeat) return;
      if (this.phase === "over") this.level(this.round.level, true);
      else this.play();
      return;
    }
    const a = keys[this.id][e.code];
    if (!a || (this.phase !== "playing" && this.phase !== "ready")) return;
    e.preventDefault();
    if (e.repeat) return;
    if (this.phase === "ready") this.play();
    this.round.press(a);
  };
  private up = (e: KeyboardEvent) => {
    const a = keys[this.id][e.code];
    if (a) this.round.release(a);
  };
  touch(id: number, action?: Action, x = 0, y = 0) {
    if (this.phase === "ready") this.play();
    if (this.phase !== "playing") return;
    const a = action ?? this.round.tap(x, y);
    if (a) {
      this.pointers.set(id, a);
      this.round.press(a);
    }
  }
  release(id: number) {
    const a = this.pointers.get(id);
    this.pointers.delete(id);
    if (a && ![...this.pointers.values()].includes(a)) this.round.release(a);
  }
  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.effects.close();
    window.removeEventListener("keydown", this.down);
    window.removeEventListener("keyup", this.up);
    window.removeEventListener("blur", this.blur);
    document.removeEventListener("visibilitychange", this.visibility);
  }
}
