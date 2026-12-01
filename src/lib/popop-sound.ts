import type { Species } from "./popop-config";

let ctx: AudioContext | null = null;
function tone(freq: number, dur: number, type: OscillatorType, at = 0, vol = 0.08) {
  if (typeof window === "undefined") return;
  ctx ??= new AudioContext();
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  const t = ctx.currentTime + at;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

/** Petit son propre à chaque espèce (M0.8) : ronron, bips, souffle, écho doux. */
export function speciesSound(species: Species, happy = true) {
  const k = happy ? 1 : 0.75;
  switch (species) {
    case "felin":
      for (let i = 0; i < 4; i++) tone(90 * k, 0.12, "sawtooth", i * 0.11, 0.04);
      tone(660 * k, 0.18, "sine", 0.45);
      break;
    case "robot":
      tone(880 * k, 0.08, "square", 0, 0.04);
      tone(1320 * k, 0.08, "square", 0.12, 0.04);
      tone(990 * k, 0.1, "square", 0.24, 0.04);
      break;
    case "dragon":
      tone(220 * k, 0.25, "triangle", 0);
      tone(330 * k, 0.2, "triangle", 0.18);
      break;
    case "fantome":
      tone(520 * k, 0.5, "sine", 0, 0.06);
      tone(780 * k, 0.6, "sine", 0.2, 0.04);
      break;
  }
}
export function uiSound() {
  tone(740, 0.08, "sine", 0, 0.05);
}
