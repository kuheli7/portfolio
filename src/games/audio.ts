import type { Cue } from "./core";

// Short, original feedback effects. Create the audio context only after a gesture.
const sounds: Record<Cue, [number, number, number, OscillatorType]> = {
  pick: [730, 1390, 0.19, "sine"],
  switch: [438, 135, 0.084, "triangle"],
  splash: [410, 142, 0.23, "sine"],
  mistake: [240, 80, 0.27, "triangle"],
  jump: [240, 570, 0.135, "sine"],
  rewind: [990, 194, 0.52, "sine"],
  win: [395, 1410, 0.5, "sine"],
};
export class Effects {
  context?: AudioContext;
  muted = false;
  enable() {
    if (this.muted || !window.AudioContext) return;
    try {
      this.context ??= new AudioContext();
      if (this.context.state === "suspended") void this.context.resume().catch(() => {});
    } catch {
      /* Audio is optional on browsers that restrict playback. */
    }
  }
  play = (cue: Cue) => {
    const ac = this.context;
    if (!ac || this.muted || ac.state !== "running") return;
    const [a, b, time, type] = sounds[cue];
    const osc = ac.createOscillator(),
      amp = ac.createGain(),
      t = ac.currentTime;
    osc.type = type;
    osc.frequency.setValueAtTime(a, t);
    osc.frequency.exponentialRampToValueAtTime(b, t + time);
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.exponentialRampToValueAtTime(0.07, t + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + time);
    osc.connect(amp).connect(ac.destination);
    osc.start();
    osc.stop(t + time + 0.01);
  };
  close() {
    void this.context?.close().catch(() => {});
    this.context = undefined;
  }
}
