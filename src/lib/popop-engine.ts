import {
  POPOP_CONFIG,
  type ActionKey,
  type GaugeKey,
  type Species,
  type FoodKey,
} from "./popop-config";

export type Gauges = Record<GaugeKey, number>;
export type HealthState = "bien" | "malade" | "endormi";
export type TutorialStep =
  | "caresser"
  | "nourrir"
  | "laver"
  | "jouer"
  | "boutique"
  | "fini";

export type FoodInventory = Record<FoodKey, number>;

export interface PopopSave {
  version: 2;
  mode: "invite";
  birthYear: number;
  species: Species;
  name: string;
  gauges: Gauges;
  health: HealthState;
  xp: number;
  profileXp: number;
  remedies: number;
  coins: number;
  inventory: FoodInventory;
  tutorial: TutorialStep;
  shopTutorialDone: boolean;
  villageTutorialDone: boolean;
  friendsTutorialDone: boolean;
  freeCookieClaimed: boolean;
  lastUpdate: number;
  sleepingSince: number | null;
}

export const STARTER_INVENTORY: FoodInventory = {
  fraise: 2,
  pomme: 2,
  cookie: 1,
  gateau: 1,
};

export const STARTER_COINS = 150;

export const GAUGE_KEYS: GaugeKey[] = ["faim", "joie", "energie", "hygiene"];
export const TUTORIAL_ORDER: TutorialStep[] = [
  "caresser",
  "nourrir",
  "laver",
  "jouer",
  "boutique",
  "fini",
];

const clamp = (v: number) => Math.max(0, Math.min(100, v));

export function allZero(g: Gauges) {
  return GAUGE_KEYS.every((k) => g[k] <= 0);
}

/** Garantit la présence d'un inventaire, y compris pour les anciennes sauvegardes. */
export function ensureInventory(save: PopopSave): PopopSave {
  const inventory = { ...STARTER_INVENTORY, ...(save.inventory ?? {}) };
  const shopTutorialDone = save.shopTutorialDone ?? false;

  // Les anciennes parties qui avaient terminé les quatre actions
  // mais pas encore découvert la boutique passent à cette étape.
  const tutorial =
    save.tutorial === "fini" && !shopTutorialDone ? "boutique" : save.tutorial;

  return {
    ...save,
     sleepingSince:
    typeof save.sleepingSince === "number" && Number.isFinite(save.sleepingSince)
      ? save.sleepingSince
      : null,
    version: 2,
    profileXp:
      typeof save.profileXp === "number" && Number.isFinite(save.profileXp)
        ? save.profileXp
        : 0,
    tutorial,
    shopTutorialDone,
    villageTutorialDone: save.villageTutorialDone ?? false,
    friendsTutorialDone: save.friendsTutorialDone ?? false,
    freeCookieClaimed: save.freeCookieClaimed ?? false,
    coins:
      typeof save.coins === "number" && Number.isFinite(save.coins)
        ? save.coins
        : STARTER_COINS,
    inventory,
  };
}

/** Attribue l'XP au compagnon et 80 % au profil. */
export function awardXp(save: PopopSave, amount: number): PopopSave {
  save = ensureInventory(save);

  const profileGain = Math.round(amount * 0.8);

  return {
    ...save,
    xp: save.xp + amount,
    profileXp: save.profileXp + profileGain,
  };
}

/** Applique l'écoulement du temps. */
export function applyElapsed(
  save: PopopSave,
  now: number,
  offline: boolean,
): PopopSave {
  save = ensureInventory(save);

  const ms = Math.max(0, now - save.lastUpdate);
  const hours = ms / 3_600_000;
  const factor = offline ? POPOP_CONFIG.offlineDecayFactor : 1;
  const gauges = { ...save.gauges };

  // Récupération d'énergie pendant le sommeil
  if (save.sleepingSince !== null) {
    gauges.energie = clamp(
      gauges.energie +
        (ms / 60_000) * POPOP_CONFIG.sleepEnergyPerMinute,
    );

    // Les autres jauges continuent de diminuer
    for (const k of GAUGE_KEYS) {
      if (k === "energie") continue;

      gauges[k] = clamp(
        gauges[k] - POPOP_CONFIG.decayPerHour[k] * hours * factor,
      );
    }

    const health: HealthState =
      save.health === "malade" || allZero(gauges)
        ? "malade"
        : save.health === "endormi"
          ? "bien"
          : save.health;

    return {
      ...save,
      gauges,
      health,
      sleepingSince: gauges.energie >= 100 ? null : save.sleepingSince,
      lastUpdate: now,
    };
  }

  // Gestion d'une absence prolongée
  if (offline && hours >= POPOP_CONFIG.sleepAfterAbsenceHours) {
    const v = POPOP_CONFIG.wakeUpGaugeValue;
    return {
      ...save,
      gauges: { faim: v, joie: v, energie: v, hygiene: v },
      health: "endormi",
      lastUpdate: now,
    };
  }

  // Décroissance normale des jauges
  for (const k of GAUGE_KEYS) {
    gauges[k] = clamp(
      gauges[k] - POPOP_CONFIG.decayPerHour[k] * hours * factor,
    );
  }

  const health: HealthState =
    save.health === "malade" || allZero(gauges) ? "malade" : save.health;

  return { ...save, gauges, health, lastUpdate: now };
}

export function levelFromXp(xp: number) {
  return Math.min(
    POPOP_CONFIG.maxLevel,
    1 + Math.floor(xp / POPOP_CONFIG.xpPerLevel),
  );
}

/** Calcule le niveau permanent du profil, sans plafond. */
export function levelFromProfileXp(profileXp: number) {
  return 1 + Math.floor(profileXp / POPOP_CONFIG.profileXpPerLevel);
}

/** Fait avancer le tutoriel et attribue sa récompense éventuelle. */
function advanceTutorial(save: PopopSave, action: ActionKey) {
  let tutorial = save.tutorial;
  let remedies = save.remedies;

  if (tutorial === action) {
    const next = TUTORIAL_ORDER[TUTORIAL_ORDER.indexOf(tutorial) + 1] ?? "fini";

    tutorial = next;

    if (next === "fini") {
      remedies += POPOP_CONFIG.tutorialRewardRemedies;
    }
  }

  return { tutorial, remedies };
}
/** Termine le tutoriel initial après la découverte de la boutique. */
export function finishShopTutorial(save: PopopSave): PopopSave {
  save = ensureInventory(save);

  if (save.tutorial !== "boutique" || save.shopTutorialDone) {
    return save;
  }

  return {
    ...save,
    tutorial: "fini",
    shopTutorialDone: true,
    remedies: save.remedies + POPOP_CONFIG.tutorialRewardRemedies,
  };
}

/** Démarre le sommeil et enregistre son heure de début. */
export function startSleep(save: PopopSave, now: number): PopopSave {
  save = ensureInventory(save);

  if (save.sleepingSince !== null) return save;

  if (save.gauges.energie >= 100) {
    return { ...save, sleepingSince: null, lastUpdate: now };
  }

  return {
    ...save,
    sleepingSince: now,
    lastUpdate: now,
  };
}


/** Réveille le Pop'op et conserve l'énergie récupérée. */
export function wakeSleep(save: PopopSave, now: number): PopopSave {
  save = ensureInventory(save);

  if (save.sleepingSince === null) return save;

  const updated = applyElapsed(save, now, false);

  return {
    ...updated,
    sleepingSince: null,
    lastUpdate: now,
  };
}

/** Actions classiques : caresser, laver, jouer, dormir et nourrir (ancienne action). */
export function applyAction(save: PopopSave, action: ActionKey): PopopSave {
  save = ensureInventory(save);
  if (action === "dormir") return save;
 

  const gains = POPOP_CONFIG.actionGains[action] as Partial<Gauges>;
  const factor = save.health === "malade" ? POPOP_CONFIG.sickGainFactor : 1;
  const gauges = { ...save.gauges };

  for (const k of GAUGE_KEYS) {
    const g = gains[k];

    if (g !== undefined) {
      gauges[k] = clamp(gauges[k] + (g > 0 ? g * factor : g));
    }
  }

  let health: HealthState = save.health === "endormi" ? "bien" : save.health;

  if (
    health === "malade" &&
    GAUGE_KEYS.every((k) => gauges[k] >= POPOP_CONFIG.slowHealThreshold)
  ) {
    health = "bien";
  }

  const { tutorial, remedies } = advanceTutorial(save, action);

  return {
    ...save,
    gauges,
    health,
    tutorial,
    remedies,
    xp: save.xp + POPOP_CONFIG.xp.facile,
profileXp: save.profileXp + Math.round(POPOP_CONFIG.xp.facile * 0.8),
  };
}

/** Ajoute un aliment à l'inventaire. */
export function addFood(
  save: PopopSave,
  food: FoodKey,
  quantity = 1,
): PopopSave {
  save = ensureInventory(save);

  if (!Number.isInteger(quantity) || quantity <= 0) return save;

  return {
    ...save,
    inventory: {
      ...save.inventory,
      [food]: save.inventory[food] + quantity,
    },
  };
}

/** Offre le cookie de bienvenue une seule fois. */
export function claimFreeCookie(save: PopopSave): PopopSave {
  save = ensureInventory(save);

  if (save.freeCookieClaimed) return save;

  return {
    ...save,
    freeCookieClaimed: true,
    inventory: {
      ...save.inventory,
      cookie: save.inventory.cookie + 1,
    },
  };
}

/** Achète un aliment avec les pièces du joueur. */
export function buyFood(
  save: PopopSave,
  food: FoodKey,
  quantity = 1,
): PopopSave {
  save = ensureInventory(save);

  if (!Number.isInteger(quantity) || quantity <= 0) return save;

  const price = POPOP_CONFIG.foods[food].price * quantity;

  if (!Number.isFinite(price) || price <= 0 || save.coins < price) {
    return save;
  }

  return {
    ...save,
    coins: save.coins - price,
    inventory: {
      ...save.inventory,
      [food]: save.inventory[food] + quantity,
    },
  };
}

/** Achète un remède avec les pièces du joueur. */
export function buyRemedy(save: PopopSave, quantity = 1): PopopSave {
  save = ensureInventory(save);

  if (!Number.isInteger(quantity) || quantity <= 0) return save;

  const price = POPOP_CONFIG.remedyPrice * quantity;

  if (!Number.isFinite(price) || price <= 0 || save.coins < price) {
    return save;
  }

  return {
    ...save,
    coins: save.coins - price,
    remedies: save.remedies + quantity,
  };
}
/** Consomme un aliment et applique ses effets. */
export function useFood(save: PopopSave, food: FoodKey): PopopSave {
  save = ensureInventory(save);

  if (save.inventory[food] <= 0) return save;

  const item = POPOP_CONFIG.foods[food];
  const favorite = POPOP_CONFIG.foodPreferences[save.species];
  const factor = save.health === "malade" ? POPOP_CONFIG.sickGainFactor : 1;

  const gauges = { ...save.gauges };

  for (const k of GAUGE_KEYS) {
    const gain = item.effects[k] ?? 0;

    if (gain > 0) {
      gauges[k] = clamp(gauges[k] + gain * factor);
    }
  }

  if (food === favorite) {
    gauges.joie = clamp(gauges.joie + POPOP_CONFIG.favoriteFoodBonus * factor);
  }

  let health: HealthState = save.health === "endormi" ? "bien" : save.health;

  if (
    health === "malade" &&
    GAUGE_KEYS.every((k) => gauges[k] >= POPOP_CONFIG.slowHealThreshold)
  ) {
    health = "bien";
  }

  const { tutorial, remedies } = advanceTutorial(save, "nourrir");

  return {
    ...save,
    gauges,
    health,
    inventory: {
      ...save.inventory,
      [food]: save.inventory[food] - 1,
    },
    tutorial,
    remedies,
    xp: save.xp + POPOP_CONFIG.xp.facile,
profileXp: save.profileXp + Math.round(POPOP_CONFIG.xp.facile * 0.8),
  };
}

export function useRemedy(save: PopopSave): PopopSave {
  save = ensureInventory(save);

  if (save.remedies <= 0) return save;

  const r = POPOP_CONFIG.remedyRestore;
  const gauges = { ...save.gauges };

  for (const k of GAUGE_KEYS) {
    gauges[k] = clamp(gauges[k] + r);
  }

  return {
    ...save,
    gauges,
    health: "bien",
    remedies: save.remedies - 1,
  };
}

export function addXp(save: PopopSave, amount: number): PopopSave {
  return awardXp(save, amount);
}

export type Mood =
  | "joyeux"
  | "content"
  | "fatigue"
  | "triste"
  | "malade"
  | "endormi";

export function moodOf(save: PopopSave): Mood {
  if (save.health === "malade") return "malade";
  if (save.health === "endormi") return "endormi";

  const low = GAUGE_KEYS.filter(
    (k) => save.gauges[k] < POPOP_CONFIG.lowThreshold,
  ).length;

  if (low >= 2) return "triste";
  if (save.gauges.energie < POPOP_CONFIG.lowThreshold) return "fatigue";

  const avg = GAUGE_KEYS.reduce((s, k) => s + save.gauges[k], 0) / 4;

  return avg >= 70 ? "joyeux" : "content";
}

export function newSave(p: {
  birthYear: number;
  species: Species;
  name: string;
  now: number;
}): PopopSave {
  return {
    version: 2,
    mode: "invite",
    birthYear: p.birthYear,
    species: p.species,
    name: p.name,
    gauges: { ...POPOP_CONFIG.tutorialStartGauges },
    health: "bien",
    xp: 0,
    profileXp: 0,
    remedies: 0,
    coins: STARTER_COINS,
    inventory: { ...STARTER_INVENTORY },
    tutorial: "caresser",
    shopTutorialDone: false,
    villageTutorialDone: false,
    friendsTutorialDone: false,
    freeCookieClaimed: false,
    lastUpdate: p.now,
    sleepingSince: null,
  };
}

/** Termine un mini-jeu et attribue les récompenses selon la performance. */
export function finishMiniGame(
  save: PopopSave,
  score: number,
  performance: number,
  bonusXp: number = 0,
): PopopSave {
  save = ensureInventory(save);

  const safeScore = Number.isFinite(score) ? Math.max(0, score) : 0;
  const safePerformance = Number.isFinite(performance)
    ? Math.max(0, Math.min(100, performance))
    : 0;

  const safeBonusXp = Number.isFinite(bonusXp)
    ? Math.max(0, Math.round(bonusXp))
    : 0;

  const rewards = POPOP_CONFIG.miniGameRewards;

  // Bonus progressif entre 25 et 40 %
  const bonus =
    rewards.minBonus +
    (safePerformance / 100) * (rewards.maxBonus - rewards.minBonus);

  const xpReward = Math.round(rewards.baseXp * (1 + bonus));
  const totalXpReward = xpReward + safeBonusXp;

  const coinsReward = Math.min(
    rewards.maxCoinsPerGame,
    Math.round(rewards.baseCoins * (1 + bonus)),
  );

  const gauges = {
    ...save.gauges,
    joie: clamp(save.gauges.joie + Math.min(20, 5 + safeScore)),
    energie: clamp(save.gauges.energie - 5),
  };

  // awardXp attribue aussi automatiquement 80 % de l'XP au profil.
  const rewardedSave = awardXp(save, totalXpReward);

  return {
    ...rewardedSave,
    gauges,
    coins: rewardedSave.coins + coinsReward,
  };
}