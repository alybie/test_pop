//#region node_modules/.nitro/vite/services/ssr/assets/popop-engine-dwxbdYeE.js
var POPOP_CONFIG = {
	decayPerHour: {
		faim: 12,
		joie: 10,
		energie: 8,
		hygiene: 6
	},
	offlineDecayFactor: .25,
	sleepEnergyPerMinute: 10,
	sleepAfterAbsenceHours: 168,
	wakeUpGaugeValue: 10,
	actionGains: {
		nourrir: { faim: 18 },
		laver: { hygiene: 18 },
		jouer: {
			joie: 18,
			energie: -5
		},
		caresser: { joie: 15 }
	},
	foods: {
		fraise: {
			label: "Fraise",
			price: 5,
			effects: {
				faim: 15,
				joie: 0
			}
		},
		pomme: {
			label: "Pomme",
			price: 6,
			effects: {
				faim: 20,
				joie: 0
			}
		},
		cookie: {
			label: "Cookie",
			price: 8,
			effects: {
				faim: 12,
				joie: 5
			}
		},
		gateau: {
			label: "Part de gâteau",
			price: 12,
			effects: {
				faim: 20,
				joie: 8
			}
		}
	},
	foodPreferences: {
		felin: "pomme",
		robot: "cookie",
		dragon: "gateau",
		fantome: "fraise"
	},
	favoriteFoodBonus: 10,
	remedyRestore: 35,
	sickGainFactor: .5,
	slowHealThreshold: 35,
	lowThreshold: 25,
	tutorialStartGauges: {
		faim: 55,
		joie: 55,
		energie: 70,
		hygiene: 55
	},
	xp: {
		facile: 5,
		moyenne: 15,
		forte: 40
	},
	miniGameRewards: {
		baseXp: 12,
		baseCoins: 8,
		minBonus: .25,
		maxBonus: .4,
		maxCoinsPerGame: 12
	},
	xpPerLevel: 100,
	profileXpPerLevel: 100,
	maxLevel: 20,
	tutorialRewardRemedies: 1
};
var STARTER_INVENTORY = {
	fraise: 2,
	pomme: 2,
	cookie: 1,
	gateau: 1
};
var GAUGE_KEYS = [
	"faim",
	"joie",
	"energie",
	"hygiene"
];
var TUTORIAL_ORDER = [
	"caresser",
	"nourrir",
	"laver",
	"jouer",
	"boutique",
	"fini"
];
var clamp = (v) => Math.max(0, Math.min(100, v));
function allZero(g) {
	return GAUGE_KEYS.every((k) => g[k] <= 0);
}
/** Garantit la présence d'un inventaire, y compris pour les anciennes sauvegardes. */
function ensureInventory(save) {
	const inventory = {
		...STARTER_INVENTORY,
		...save.inventory ?? {}
	};
	const shopTutorialDone = save.shopTutorialDone ?? false;
	const tutorial = save.tutorial === "fini" && !shopTutorialDone ? "boutique" : save.tutorial;
	return {
		...save,
		sleepingSince: typeof save.sleepingSince === "number" && Number.isFinite(save.sleepingSince) ? save.sleepingSince : null,
		version: 2,
		profileXp: typeof save.profileXp === "number" && Number.isFinite(save.profileXp) ? save.profileXp : 0,
		tutorial,
		shopTutorialDone,
		villageTutorialDone: save.villageTutorialDone ?? false,
		friendsTutorialDone: save.friendsTutorialDone ?? false,
		freeCookieClaimed: save.freeCookieClaimed ?? false,
		coins: typeof save.coins === "number" && Number.isFinite(save.coins) ? save.coins : 150,
		inventory
	};
}
/** Attribue l'XP au compagnon et 80 % au profil. */
function awardXp(save, amount) {
	save = ensureInventory(save);
	const profileGain = Math.round(amount * .8);
	return {
		...save,
		xp: save.xp + amount,
		profileXp: save.profileXp + profileGain
	};
}
/** Applique l'écoulement du temps. */
function applyElapsed(save, now, offline) {
	save = ensureInventory(save);
	const ms = Math.max(0, now - save.lastUpdate);
	const hours = ms / 36e5;
	const factor = offline ? POPOP_CONFIG.offlineDecayFactor : 1;
	const gauges = { ...save.gauges };
	if (save.sleepingSince !== null) {
		gauges.energie = clamp(gauges.energie + ms / 6e4 * POPOP_CONFIG.sleepEnergyPerMinute);
		for (const k of GAUGE_KEYS) {
			if (k === "energie") continue;
			gauges[k] = clamp(gauges[k] - POPOP_CONFIG.decayPerHour[k] * hours * factor);
		}
		const health = save.health === "malade" || allZero(gauges) ? "malade" : save.health === "endormi" ? "bien" : save.health;
		return {
			...save,
			gauges,
			health,
			sleepingSince: gauges.energie >= 100 ? null : save.sleepingSince,
			lastUpdate: now
		};
	}
	if (offline && hours >= POPOP_CONFIG.sleepAfterAbsenceHours) {
		const v = POPOP_CONFIG.wakeUpGaugeValue;
		return {
			...save,
			gauges: {
				faim: v,
				joie: v,
				energie: v,
				hygiene: v
			},
			health: "endormi",
			lastUpdate: now
		};
	}
	for (const k of GAUGE_KEYS) gauges[k] = clamp(gauges[k] - POPOP_CONFIG.decayPerHour[k] * hours * factor);
	const health = save.health === "malade" || allZero(gauges) ? "malade" : save.health;
	return {
		...save,
		gauges,
		health,
		lastUpdate: now
	};
}
function levelFromXp(xp) {
	return Math.min(POPOP_CONFIG.maxLevel, 1 + Math.floor(xp / POPOP_CONFIG.xpPerLevel));
}
/** Calcule le niveau permanent du profil, sans plafond. */
function levelFromProfileXp(profileXp) {
	return 1 + Math.floor(profileXp / POPOP_CONFIG.profileXpPerLevel);
}
/** Fait avancer le tutoriel et attribue sa récompense éventuelle. */
function advanceTutorial(save, action) {
	let tutorial = save.tutorial;
	let remedies = save.remedies;
	if (tutorial === action) {
		const next = TUTORIAL_ORDER[TUTORIAL_ORDER.indexOf(tutorial) + 1] ?? "fini";
		tutorial = next;
		if (next === "fini") remedies += POPOP_CONFIG.tutorialRewardRemedies;
	}
	return {
		tutorial,
		remedies
	};
}
/** Termine le tutoriel initial après la découverte de la boutique. */
function finishShopTutorial(save) {
	save = ensureInventory(save);
	if (save.tutorial !== "boutique" || save.shopTutorialDone) return save;
	return {
		...save,
		tutorial: "fini",
		shopTutorialDone: true,
		remedies: save.remedies + POPOP_CONFIG.tutorialRewardRemedies
	};
}
/** Démarre le sommeil et enregistre son heure de début. */
function startSleep(save, now) {
	save = ensureInventory(save);
	if (save.sleepingSince !== null) return save;
	if (save.gauges.energie >= 100) return {
		...save,
		sleepingSince: null,
		lastUpdate: now
	};
	return {
		...save,
		sleepingSince: now,
		lastUpdate: now
	};
}
/** Réveille le Pop'op et conserve l'énergie récupérée. */
function wakeSleep(save, now) {
	save = ensureInventory(save);
	if (save.sleepingSince === null) return save;
	return {
		...applyElapsed(save, now, false),
		sleepingSince: null,
		lastUpdate: now
	};
}
/** Actions classiques : caresser, laver, jouer, dormir et nourrir (ancienne action). */
function applyAction(save, action) {
	save = ensureInventory(save);
	if (action === "dormir") return save;
	const gains = POPOP_CONFIG.actionGains[action];
	const factor = save.health === "malade" ? POPOP_CONFIG.sickGainFactor : 1;
	const gauges = { ...save.gauges };
	for (const k of GAUGE_KEYS) {
		const g = gains[k];
		if (g !== void 0) gauges[k] = clamp(gauges[k] + (g > 0 ? g * factor : g));
	}
	let health = save.health === "endormi" ? "bien" : save.health;
	if (health === "malade" && GAUGE_KEYS.every((k) => gauges[k] >= POPOP_CONFIG.slowHealThreshold)) health = "bien";
	const { tutorial, remedies } = advanceTutorial(save, action);
	return {
		...save,
		gauges,
		health,
		tutorial,
		remedies,
		xp: save.xp + POPOP_CONFIG.xp.facile,
		profileXp: save.profileXp + Math.round(POPOP_CONFIG.xp.facile * .8)
	};
}
/** Achète un aliment avec les pièces du joueur. */
function buyFood(save, food, quantity = 1) {
	save = ensureInventory(save);
	if (!Number.isInteger(quantity) || quantity <= 0) return save;
	const price = POPOP_CONFIG.foods[food].price * quantity;
	if (!Number.isFinite(price) || price <= 0 || save.coins < price) return save;
	return {
		...save,
		coins: save.coins - price,
		inventory: {
			...save.inventory,
			[food]: save.inventory[food] + quantity
		}
	};
}
/** Consomme un aliment et applique ses effets. */
function useFood(save, food) {
	save = ensureInventory(save);
	if (save.inventory[food] <= 0) return save;
	const item = POPOP_CONFIG.foods[food];
	const favorite = POPOP_CONFIG.foodPreferences[save.species];
	const factor = save.health === "malade" ? POPOP_CONFIG.sickGainFactor : 1;
	const gauges = { ...save.gauges };
	for (const k of GAUGE_KEYS) {
		const gain = item.effects[k] ?? 0;
		if (gain > 0) gauges[k] = clamp(gauges[k] + gain * factor);
	}
	if (food === favorite) gauges.joie = clamp(gauges.joie + POPOP_CONFIG.favoriteFoodBonus * factor);
	let health = save.health === "endormi" ? "bien" : save.health;
	if (health === "malade" && GAUGE_KEYS.every((k) => gauges[k] >= POPOP_CONFIG.slowHealThreshold)) health = "bien";
	const { tutorial, remedies } = advanceTutorial(save, "nourrir");
	return {
		...save,
		gauges,
		health,
		inventory: {
			...save.inventory,
			[food]: save.inventory[food] - 1
		},
		tutorial,
		remedies,
		xp: save.xp + POPOP_CONFIG.xp.facile,
		profileXp: save.profileXp + Math.round(POPOP_CONFIG.xp.facile * .8)
	};
}
function useRemedy(save) {
	save = ensureInventory(save);
	if (save.remedies <= 0) return save;
	const r = POPOP_CONFIG.remedyRestore;
	const gauges = { ...save.gauges };
	for (const k of GAUGE_KEYS) gauges[k] = clamp(gauges[k] + r);
	return {
		...save,
		gauges,
		health: "bien",
		remedies: save.remedies - 1
	};
}
function moodOf(save) {
	if (save.health === "malade") return "malade";
	if (save.health === "endormi") return "endormi";
	if (GAUGE_KEYS.filter((k) => save.gauges[k] < POPOP_CONFIG.lowThreshold).length >= 2) return "triste";
	if (save.gauges.energie < POPOP_CONFIG.lowThreshold) return "fatigue";
	return GAUGE_KEYS.reduce((s, k) => s + save.gauges[k], 0) / 4 >= 70 ? "joyeux" : "content";
}
function newSave(p) {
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
		coins: 150,
		inventory: { ...STARTER_INVENTORY },
		tutorial: "caresser",
		shopTutorialDone: false,
		villageTutorialDone: false,
		friendsTutorialDone: false,
		freeCookieClaimed: false,
		lastUpdate: p.now,
		sleepingSince: null
	};
}
/** Termine un mini-jeu et attribue les récompenses selon la performance. */
function finishMiniGame(save, score, performance, bonusXp = 0) {
	save = ensureInventory(save);
	const safeScore = Number.isFinite(score) ? Math.max(0, score) : 0;
	const safePerformance = Number.isFinite(performance) ? Math.max(0, Math.min(100, performance)) : 0;
	const safeBonusXp = Number.isFinite(bonusXp) ? Math.max(0, Math.round(bonusXp)) : 0;
	const rewards = POPOP_CONFIG.miniGameRewards;
	const bonus = rewards.minBonus + safePerformance / 100 * (rewards.maxBonus - rewards.minBonus);
	const totalXpReward = Math.round(rewards.baseXp * (1 + bonus)) + safeBonusXp;
	const coinsReward = Math.min(rewards.maxCoinsPerGame, Math.round(rewards.baseCoins * (1 + bonus)));
	const gauges = {
		...save.gauges,
		joie: clamp(save.gauges.joie + Math.min(20, 5 + safeScore)),
		energie: clamp(save.gauges.energie - 5)
	};
	const rewardedSave = awardXp(save, totalXpReward);
	return {
		...rewardedSave,
		gauges,
		coins: rewardedSave.coins + coinsReward
	};
}
//#endregion
export { finishMiniGame as a, levelFromXp as c, startSleep as d, useFood as f, buyFood as i, moodOf as l, wakeSleep as m, applyAction as n, finishShopTutorial as o, useRemedy as p, applyElapsed as r, levelFromProfileXp as s, POPOP_CONFIG as t, newSave as u };
