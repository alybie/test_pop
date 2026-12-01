// Réglages de jeu Pop'Op (Note de conception : « réglages, pas de règles en dur »).
// Toutes les valeurs sont indicatives et à ajuster pendant les tests (cahier M0.6).
export const POPOP_CONFIG = {
  /** Diminution des jauges par heure quand le jeu est ouvert (en points sur 100). */
  decayPerHour: { faim: 12, joie: 10, energie: 8, hygiene: 6 },
  /** Pendant l'absence, la diminution est nettement ralentie. */
  offlineDecayFactor: 0.25,
  /** Absence au-delà de laquelle le Pop'Op s'endort (heures). */
  sleepAfterAbsenceHours: 24 * 7,
  /** Jauges au réveil après une très longue absence. */
  wakeUpGaugeValue: 10,
  /** Gains des actions ordinaires (15 à 20 %). Caresser ≈ 15 % de joie. */
  actionGains: {
    nourrir: { faim: 18 },
    laver: { hygiene: 18 },
    jouer: { joie: 18, energie: -5 },
    caresser: { joie: 15 },
    dormir: { energie: 20 },
  },
  /** Le remède restaure immédiatement 35 % sur chaque jauge et met fin à l'état malade. */
  remedyRestore: 35,
  /** Sans remède, guérison lente : gains divisés quand le Pop'Op est malade. */
  sickGainFactor: 0.5,
  /** Sans remède, le Pop'Op guérit quand toutes ses jauges atteignent ce seuil. */
  slowHealThreshold: 35,
  /** Seuil « jauge basse » pour les signes de fatigue. */
  lowThreshold: 25,
  /** Jauges au départ du tutoriel, légèrement abaissées pour rendre les effets visibles. */
  tutorialStartGauges: { faim: 55, joie: 55, energie: 70, hygiene: 55 },
  xp: { facile: 5, moyenne: 15, forte: 40 },
  xpPerLevel: 100,
  maxLevel: 20,
  /** Remèdes offerts en fin de tutoriel (récompense définitive fixée en M4). */
  tutorialRewardRemedies: 1,
} as const;

export type GaugeKey = "faim" | "joie" | "energie" | "hygiene";
export type ActionKey = keyof typeof POPOP_CONFIG.actionGains;
export type Species = "felin" | "robot" | "dragon" | "fantome";
