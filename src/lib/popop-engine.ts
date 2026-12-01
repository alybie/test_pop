import { POPOP_CONFIG, type ActionKey, type GaugeKey, type Species } from "./popop-config";

export type Gauges = Record<GaugeKey, number>;
export type HealthState = "bien" | "malade" | "endormi";
export type TutorialStep = "caresser" | "nourrir" | "laver" | "jouer" | "fini";

export interface PopopSave {
  version: 1;
  mode: "invite";
  birthYear: number;
  species: Species;
  name: string;
  gauges: Gauges;
  health: HealthState;
  xp: number;
  remedies: number;
  tutorial: TutorialStep;
  lastUpdate: number;
}

export const GAUGE_KEYS: GaugeKey[] = ["faim", "joie", "energie", "hygiene"];
export const TUTORIAL_ORDER: TutorialStep[] = ["caresser", "nourrir", "laver", "jouer", "fini"];

const clamp = (v: number) => Math.max(0, Math.min(100, v));

export function allZero(g: Gauges) {
  return GAUGE_KEYS.every((k) => g[k] <= 0);
}

/** Applique l'écoulement du temps. `offline` = temps d'absence (diminution ralentie). */
export function applyElapsed(save: PopopSave, now: number, offline: boolean): PopopSave {
  const ms = Math.max(0, now - save.lastUpdate);
  const hours = ms / 3_600_000;
  if (offline && hours >= POPOP_CONFIG.sleepAfterAbsenceHours) {
    const v = POPOP_CONFIG.wakeUpGaugeValue;
    return { ...save, gauges: { faim: v, joie: v, energie: v, hygiene: v }, health: "endormi", lastUpdate: now };
  }
  const factor = offline ? POPOP_CONFIG.offlineDecayFactor : 1;
  const gauges = { ...save.gauges };
  for (const k of GAUGE_KEYS) gauges[k] = clamp(gauges[k] - POPOP_CONFIG.decayPerHour[k] * hours * factor);
  // Malade uniquement quand les quatre jauges sont simultanément à zéro.
  const health: HealthState = save.health === "malade" || allZero(gauges) ? "malade" : save.health;
  return { ...save, gauges, health, lastUpdate: now };
}

export function levelFromXp(xp: number) {
  return Math.min(POPOP_CONFIG.maxLevel, 1 + Math.floor(xp / POPOP_CONFIG.xpPerLevel));
}

export function applyAction(save: PopopSave, action: ActionKey): PopopSave {
  const gains = POPOP_CONFIG.actionGains[action] as Partial<Gauges>;
  const factor = save.health === "malade" ? POPOP_CONFIG.sickGainFactor : 1;
  const gauges = { ...save.gauges };
  for (const k of GAUGE_KEYS) {
    const g = gains[k];
    if (g !== undefined) gauges[k] = clamp(gauges[k] + (g > 0 ? g * factor : g));
  }
  let health: HealthState = save.health === "endormi" ? "bien" : save.health;
  if (health === "malade" && GAUGE_KEYS.every((k) => gauges[k] >= POPOP_CONFIG.slowHealThreshold)) health = "bien";
  let tutorial = save.tutorial;
  let remedies = save.remedies;
  if (tutorial === action) {
    const next = TUTORIAL_ORDER[TUTORIAL_ORDER.indexOf(tutorial) + 1] ?? "fini";
    tutorial = next;
    if (next === "fini") remedies += POPOP_CONFIG.tutorialRewardRemedies;
  }
  return { ...save, gauges, health, tutorial, remedies, xp: save.xp + POPOP_CONFIG.xp.facile };
}

export function useRemedy(save: PopopSave): PopopSave {
  if (save.remedies <= 0) return save;
  const r = POPOP_CONFIG.remedyRestore;
  const gauges = { ...save.gauges };
  for (const k of GAUGE_KEYS) gauges[k] = clamp(gauges[k] + r);
  return { ...save, gauges, health: "bien", remedies: save.remedies - 1 };
}

export function addXp(save: PopopSave, amount: number): PopopSave {
  return { ...save, xp: save.xp + amount };
}

export type Mood = "joyeux" | "content" | "fatigue" | "triste" | "malade" | "endormi";
export function moodOf(save: PopopSave): Mood {
  if (save.health === "malade") return "malade";
  if (save.health === "endormi") return "endormi";
  const low = GAUGE_KEYS.filter((k) => save.gauges[k] < POPOP_CONFIG.lowThreshold).length;
  if (low >= 2) return "triste";
  if (save.gauges.energie < POPOP_CONFIG.lowThreshold) return "fatigue";
  const avg = GAUGE_KEYS.reduce((s, k) => s + save.gauges[k], 0) / 4;
  return avg >= 70 ? "joyeux" : "content";
}

export function newSave(p: { birthYear: number; species: Species; name: string; now: number }): PopopSave {
  return {
    version: 1,
    mode: "invite",
    birthYear: p.birthYear,
    species: p.species,
    name: p.name,
    gauges: { ...POPOP_CONFIG.tutorialStartGauges },
    health: "bien",
    xp: 0,
    remedies: 0,
    tutorial: "caresser",
    lastUpdate: p.now,
  };
}

/** Fin d'un mini-jeu : un peu de joie, un peu de fatigue, XP « moyenne ». */
export function finishMiniGame(save: PopopSave, score: number): PopopSave {
  const gauges = { ...save.gauges, joie: clamp(save.gauges.joie + Math.min(20, 5 + score)), energie: clamp(save.gauges.energie - 5) };
  return { ...save, gauges, xp: save.xp + POPOP_CONFIG.xp.moyenne };
}
