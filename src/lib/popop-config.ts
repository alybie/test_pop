
  // Réglages de jeu Pop'Op
  // Toutes les valeurs sont indicatives et ajustables pendant les tests.

  export const POPOP_CONFIG = {
    decayPerHour: { faim: 12, joie: 10, energie: 8, hygiene: 6 },
    offlineDecayFactor: 0.25,
    sleepEnergyPerMinute: 10,
    sleepAfterAbsenceHours: 24 * 7,
    wakeUpGaugeValue: 10,

    actionGains: {
      nourrir: { faim: 18 },
      laver: { hygiene: 18 },
      jouer: { joie: 18, energie: -5 },
      caresser: { joie: 15 },
    },

    // Aliments disponibles dans Pop'Op
    foods: {
      fraise: {
        label: "Fraise",
        price: 5,
        effects: { faim: 15, joie: 0 },
      },
      pomme: {
        label: "Pomme",
        price: 6,
        effects: { faim: 20, joie: 0 },
      },
      cookie: {
        label: "Cookie",
        price: 8,
        effects: { faim: 12, joie: 5 },
      },
      gateau: {
        label: "Part de gâteau",
        price: 12,
        effects: { faim: 20, joie: 8 },
      },
    },

    // Préférence alimentaire de chaque espèce
    foodPreferences: {
      felin: "pomme",
      robot: "cookie",
      dragon: "gateau",
      fantome: "fraise",
    },

    // Bonus de joie lorsque le Pop'Op reçoit son aliment préféré
    favoriteFoodBonus: 10,

    remedyRestore: 35,
    remedyPrice: 20,
    sickGainFactor: 0.5,
    slowHealThreshold: 35,
    lowThreshold: 25,
    tutorialStartGauges: { faim: 55, joie: 55, energie: 70, hygiene: 55 },
    xp: { facile: 5, moyenne: 15, forte: 40 },
    miniGameRewards: {
  baseXp: 12,
  baseCoins: 8,
  minBonus: 0.25,
  maxBonus: 0.40,
  maxCoinsPerGame: 12,
},
  xpPerLevel: 100,
  profileXpPerLevel: 100,
  maxLevel: 20,
    tutorialRewardRemedies: 1,
  } as const;

  export type GaugeKey = "faim" | "joie" | "energie" | "hygiene";
  export type ActionKey = keyof typeof POPOP_CONFIG.actionGains | "dormir";
  export type Species = "felin" | "robot" | "dragon" | "fantome";

  export type FoodKey = keyof typeof POPOP_CONFIG.foods;
