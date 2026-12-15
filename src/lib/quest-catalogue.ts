import type { Quest, QuestObjective, QuestRewards, QuestPeriod, QuestDifficulty, QuestCatalogue } from "./quest-types";
import { QUEST_REWARDS_CONFIG } from "./quest-types";

function rewardsFor(period: QuestPeriod, difficulty: QuestDifficulty): QuestRewards {
  return QUEST_REWARDS_CONFIG[period][difficulty];
}

function createQuest(
  id: string,
  period: QuestPeriod,
  difficulty: QuestDifficulty,
  title: string,
  objectives: QuestObjective[],
  minProfileLevel?: number,
  requiredFeature?: string,
): Quest {
  return {
    id,
    period,
    difficulty,
    title,
    description: title,
    objectives,
    rewards: rewardsFor(period, difficulty),
    minProfileLevel,
    requiredFeature,
  };
}

const DAILY_EASY: Quest[] = [
  createQuest("QJ-F01", "daily", "easy", "Nourrir un Pop'op 1 fois", [{ type: "feed", target: 1 }]),
  createQuest("QJ-F02", "daily", "easy", "Caresser un Pop'op 3 fois", [{ type: "pet", target: 3 }]),
  createQuest("QJ-F03", "daily", "easy", "Laver un Pop'op 1 fois", [{ type: "wash", target: 1 }]),
  createQuest("QJ-F04", "daily", "easy", "Jouer avec un Pop'op 1 fois", [{ type: "play", target: 1 }]),
  createQuest("QJ-F05", "daily", "easy", "Augmenter la jauge de joie de 10 points", [{ type: "joy_gauge", target: 10 }]),
  createQuest("QJ-F06", "daily", "easy", "Augmenter la jauge d'énergie de 10 points", [{ type: "energy_gauge", target: 10 }]),
  createQuest("QJ-F07", "daily", "easy", "Augmenter la jauge d'hygiène de 10 points", [{ type: "hygiene_gauge", target: 10 }]),
  createQuest("QJ-F08", "daily", "easy", "Donner 1 fraise à un Pop'op", [{ type: "give_fraise", target: 1 }]),
  createQuest("QJ-F09", "daily", "easy", "Donner 1 cookie à un Pop'op", [{ type: "give_cookie", target: 1 }]),
  createQuest("QJ-F10", "daily", "easy", "Donner 1 pomme à un Pop'op", [{ type: "give_pomme", target: 1 }]),
  createQuest("QJ-F11", "daily", "easy", "Donner 1 gâteau à un Pop'op", [{ type: "give_gateau", target: 1 }]),
  createQuest("QJ-F12", "daily", "easy", "Terminer 1 mini-jeu", [{ type: "finish_minigame", target: 1 }]),
  createQuest("QJ-F13", "daily", "easy", "Terminer 2 mini-jeux", [{ type: "finish_minigame", target: 2 }]),
  createQuest("QJ-F14", "daily", "easy", "Gagner 1 mini-jeu", [{ type: "win_minigame", target: 1 }]),
  createQuest("QJ-F15", "daily", "easy", "Gagner 20 XP de profil", [{ type: "gain_profile_xp", target: 20 }]),
  createQuest("QJ-F16", "daily", "easy", "Effectuer 1 achat payant en boutique", [{ type: "purchase_paid", target: 1 }]),
  createQuest("QJ-F17", "daily", "easy", "Dépenser 25 pièces en boutique", [{ type: "spend_coins", target: 25 }]),
  createQuest("QJ-F18", "daily", "easy", "Acheter 1 remède", [{ type: "buy_remedy", target: 1 }]),
  createQuest("QJ-F19", "daily", "easy", "Se connecter au jeu", [{ type: "login", target: 1 }]),
  createQuest("QJ-F20", "daily", "easy", "Visiter 1 lieu accessible", [{ type: "visit_place", target: 1 }]),
];

const DAILY_MEDIUM: Quest[] = [
  createQuest("QJ-M01", "daily", "medium", "Nourrir un Pop'op 3 fois", [{ type: "feed", target: 3 }]),
  createQuest("QJ-M02", "daily", "medium", "Caresser un Pop'op 8 fois", [{ type: "pet", target: 8 }]),
  createQuest("QJ-M03", "daily", "medium", "Laver un Pop'op 2 fois", [{ type: "wash", target: 2 }]),
  createQuest("QJ-M04", "daily", "medium", "Jouer avec un Pop'op 3 fois", [{ type: "play", target: 3 }]),
  createQuest("QJ-M05", "daily", "medium", "Augmenter la jauge de joie de 25 points", [{ type: "joy_gauge", target: 25 }]),
  createQuest("QJ-M06", "daily", "medium", "Augmenter la jauge d'énergie de 25 points", [{ type: "energy_gauge", target: 25 }]),
  createQuest("QJ-M07", "daily", "medium", "Augmenter la jauge d'hygiène de 25 points", [{ type: "hygiene_gauge", target: 25 }]),
  createQuest("QJ-M08", "daily", "medium", "Donner 3 fraises à un Pop'op", [{ type: "give_fraise", target: 3 }]),
  createQuest("QJ-M09", "daily", "medium", "Donner 3 cookies à un Pop'op", [{ type: "give_cookie", target: 3 }]),
  createQuest("QJ-M10", "daily", "medium", "Donner 2 gâteaux à un Pop'op", [{ type: "give_gateau", target: 2 }]),
  createQuest("QJ-M11", "daily", "medium", "Terminer 3 mini-jeux", [{ type: "finish_minigame", target: 3 }]),
  createQuest("QJ-M12", "daily", "medium", "Gagner 2 mini-jeux", [{ type: "win_minigame", target: 2 }]),
  createQuest("QJ-M13", "daily", "medium", "Terminer 1 mini-jeu avec un ami", [{ type: "finish_minigame_with_friend", target: 1 }], undefined, "friends"),
  createQuest("QJ-M14", "daily", "medium", "Gagner 50 XP de profil", [{ type: "gain_profile_xp", target: 50 }]),
  createQuest("QJ-M15", "daily", "medium", "Faire gagner 1 niveau au Pop'op ciblé", [{ type: "level_up_popop", target: 1 }]),
  createQuest("QJ-M16", "daily", "medium", "Effectuer 2 achats payants en boutique", [{ type: "purchase_paid", target: 2 }]),
  createQuest("QJ-M17", "daily", "medium", "Dépenser 75 pièces en boutique", [{ type: "spend_coins", target: 75 }]),
  createQuest("QJ-M18", "daily", "medium", "Acheter 2 remèdes", [{ type: "buy_remedy", target: 2 }]),
  createQuest("QJ-M19", "daily", "medium", "Visiter 2 lieux accessibles", [{ type: "visit_place", target: 2 }]),
  createQuest("QJ-M20", "daily", "medium", "Terminer 1 dialogue avec un PNJ", [{ type: "complete_npc_dialogue", target: 1 }]),
];

const DAILY_HARD: Quest[] = [
  createQuest("QJ-D01", "daily", "hard", "Nourrir un Pop'op 5 fois", [{ type: "feed", target: 5 }], 5),
  createQuest("QJ-D02", "daily", "hard", "Caresser un Pop'op 15 fois", [{ type: "pet", target: 15 }], 5),
  createQuest("QJ-D03", "daily", "hard", "Laver un Pop'op 3 fois", [{ type: "wash", target: 3 }], 5),
  createQuest("QJ-D04", "daily", "hard", "Jouer avec un Pop'op 5 fois", [{ type: "play", target: 5 }], 5),
  createQuest("QJ-D05", "daily", "hard", "Augmenter la jauge de joie de 40 points", [{ type: "joy_gauge", target: 40 }], 5),
  createQuest("QJ-D06", "daily", "hard", "Augmenter la jauge d'énergie de 40 points", [{ type: "energy_gauge", target: 40 }], 5),
  createQuest("QJ-D07", "daily", "hard", "Augmenter la jauge d'hygiène de 40 points", [{ type: "hygiene_gauge", target: 40 }], 5),
  createQuest("QJ-D08", "daily", "hard", "Donner 5 fraises à un Pop'op", [{ type: "give_fraise", target: 5 }], 5),
  createQuest("QJ-D09", "daily", "hard", "Donner 5 cookies à un Pop'op", [{ type: "give_cookie", target: 5 }], 5),
  createQuest("QJ-D10", "daily", "hard", "Donner 3 gâteaux à un Pop'op", [{ type: "give_gateau", target: 3 }], 5),
  createQuest("QJ-D11", "daily", "hard", "Terminer 5 mini-jeux", [{ type: "finish_minigame", target: 5 }], 5),
  createQuest("QJ-D12", "daily", "hard", "Gagner 4 mini-jeux", [{ type: "win_minigame", target: 4 }], 5),
  createQuest("QJ-D13", "daily", "hard", "Terminer 3 mini-jeux avec un ami", [{ type: "finish_minigame_with_friend", target: 3 }], 5, "friends"),
  createQuest("QJ-D14", "daily", "hard", "Gagner 100 XP de profil", [{ type: "gain_profile_xp", target: 100 }], 5),
  createQuest("QJ-D15", "daily", "hard", "Faire gagner 2 niveaux au Pop'op ciblé", [{ type: "level_up_popop", target: 2 }], 5),
  createQuest("QJ-D16", "daily", "hard", "Effectuer 3 achats payants en boutique", [{ type: "purchase_paid", target: 3 }], 5),
  createQuest("QJ-D17", "daily", "hard", "Dépenser 150 pièces en boutique", [{ type: "spend_coins", target: 150 }], 5),
  createQuest("QJ-D18", "daily", "hard", "Acheter 3 remèdes", [{ type: "buy_remedy", target: 3 }], 5),
  createQuest("QJ-D19", "daily", "hard", "Visiter 3 lieux accessibles", [{ type: "visit_place", target: 3 }], 5),
  createQuest("QJ-D20", "daily", "hard", "Terminer 3 dialogues avec des PNJ", [{ type: "complete_npc_dialogue", target: 3 }], 5),
];

const WEEKLY_EASY: Quest[] = [
  createQuest("QS-F01", "weekly", "easy", "Nourrir un Pop'op 10 fois", [{ type: "feed", target: 10 }]),
  createQuest("QS-F02", "weekly", "easy", "Caresser un Pop'op 20 fois", [{ type: "pet", target: 20 }]),
  createQuest("QS-F03", "weekly", "easy", "Laver un Pop'op 5 fois", [{ type: "wash", target: 5 }]),
  createQuest("QS-F04", "weekly", "easy", "Jouer avec un Pop'op 8 fois", [{ type: "play", target: 8 }]),
  createQuest("QS-F05", "weekly", "easy", "Augmenter la jauge de joie de 50 points", [{ type: "joy_gauge", target: 50 }]),
  createQuest("QS-F06", "weekly", "easy", "Augmenter la jauge d'énergie de 50 points", [{ type: "energy_gauge", target: 50 }]),
  createQuest("QS-F07", "weekly", "easy", "Augmenter la jauge d'hygiène de 50 points", [{ type: "hygiene_gauge", target: 50 }]),
  createQuest("QS-F08", "weekly", "easy", "Donner 5 fraises à un Pop'op", [{ type: "give_fraise", target: 5 }]),
  createQuest("QS-F09", "weekly", "easy", "Donner 5 cookies à un Pop'op", [{ type: "give_cookie", target: 5 }]),
  createQuest("QS-F10", "weekly", "easy", "Donner 3 gâteaux à un Pop'op", [{ type: "give_gateau", target: 3 }]),
  createQuest("QS-F11", "weekly", "easy", "Terminer 5 mini-jeux", [{ type: "finish_minigame", target: 5 }]),
  createQuest("QS-F12", "weekly", "easy", "Gagner 3 mini-jeux", [{ type: "win_minigame", target: 3 }]),
  createQuest("QS-F13", "weekly", "easy", "Terminer 2 mini-jeux avec un ami", [{ type: "finish_minigame_with_friend", target: 2 }], undefined, "friends"),
  createQuest("QS-F14", "weekly", "easy", "Gagner 100 XP de profil", [{ type: "gain_profile_xp", target: 100 }]),
  createQuest("QS-F15", "weekly", "easy", "Faire gagner 1 niveau au Pop'op ciblé", [{ type: "level_up_popop", target: 1 }]),
  createQuest("QS-F16", "weekly", "easy", "Effectuer 3 achats payants en boutique", [{ type: "purchase_paid", target: 3 }]),
  createQuest("QS-F17", "weekly", "easy", "Dépenser 100 pièces en boutique", [{ type: "spend_coins", target: 100 }]),
  createQuest("QS-F18", "weekly", "easy", "Acheter 2 remèdes", [{ type: "buy_remedy", target: 2 }]),
  createQuest("QS-F19", "weekly", "easy", "Visiter 3 lieux accessibles", [{ type: "visit_place", target: 3 }]),
  createQuest("QS-F20", "weekly", "easy", "Terminer 3 dialogues avec des PNJ", [{ type: "complete_npc_dialogue", target: 3 }]),
];

const WEEKLY_MEDIUM: Quest[] = [
  createQuest("QS-M01", "weekly", "medium", "Nourrir un Pop'op 20 fois", [{ type: "feed", target: 20 }]),
  createQuest("QS-M02", "weekly", "medium", "Caresser un Pop'op 40 fois", [{ type: "pet", target: 40 }]),
  createQuest("QS-M03", "weekly", "medium", "Laver un Pop'op 10 fois", [{ type: "wash", target: 10 }]),
  createQuest("QS-M04", "weekly", "medium", "Jouer avec un Pop'op 15 fois", [{ type: "play", target: 15 }]),
  createQuest("QS-M05", "weekly", "medium", "Augmenter la jauge de joie de 100 points", [{ type: "joy_gauge", target: 100 }]),
  createQuest("QS-M06", "weekly", "medium", "Augmenter la jauge d'énergie de 100 points", [{ type: "energy_gauge", target: 100 }]),
  createQuest("QS-M07", "weekly", "medium", "Augmenter la jauge d'hygiène de 100 points", [{ type: "hygiene_gauge", target: 100 }]),
  createQuest("QS-M08", "weekly", "medium", "Donner 10 fraises à un Pop'op", [{ type: "give_fraise", target: 10 }]),
  createQuest("QS-M09", "weekly", "medium", "Donner 10 cookies à un Pop'op", [{ type: "give_cookie", target: 10 }]),
  createQuest("QS-M10", "weekly", "medium", "Donner 6 gâteaux à un Pop'op", [{ type: "give_gateau", target: 6 }]),
  createQuest("QS-M11", "weekly", "medium", "Terminer 10 mini-jeux", [{ type: "finish_minigame", target: 10 }]),
  createQuest("QS-M12", "weekly", "medium", "Gagner 6 mini-jeux", [{ type: "win_minigame", target: 6 }]),
  createQuest("QS-M13", "weekly", "medium", "Terminer 5 mini-jeux avec un ami", [{ type: "finish_minigame_with_friend", target: 5 }], undefined, "friends"),
  createQuest("QS-M14", "weekly", "medium", "Gagner 250 XP de profil", [{ type: "gain_profile_xp", target: 250 }]),
  createQuest("QS-M15", "weekly", "medium", "Faire gagner 2 niveaux au Pop'op ciblé", [{ type: "level_up_popop", target: 2 }]),
  createQuest("QS-M16", "weekly", "medium", "Effectuer 5 achats payants en boutique", [{ type: "purchase_paid", target: 5 }]),
  createQuest("QS-M17", "weekly", "medium", "Dépenser 250 pièces en boutique", [{ type: "spend_coins", target: 250 }]),
  createQuest("QS-M18", "weekly", "medium", "Acheter 4 remèdes", [{ type: "buy_remedy", target: 4 }]),
  createQuest("QS-M19", "weekly", "medium", "Visiter 5 lieux accessibles", [{ type: "visit_place", target: 5 }]),
  createQuest("QS-M20", "weekly", "medium", "Terminer 5 dialogues avec des PNJ", [{ type: "complete_npc_dialogue", target: 5 }]),
];

const WEEKLY_HARD: Quest[] = [
  createQuest("QS-D01", "weekly", "hard", "Nourrir un Pop'op 15 fois", [{ type: "feed", target: 15 }], 5),
  createQuest("QS-D02", "weekly", "hard", "Caresser un Pop'op 30 fois", [{ type: "pet", target: 30 }], 5),
  createQuest("QS-D03", "weekly", "hard", "Laver un Pop'op 6 fois", [{ type: "wash", target: 6 }], 5),
  createQuest("QS-D04", "weekly", "hard", "Jouer avec un Pop'op 10 fois", [{ type: "play", target: 10 }], 5),
  createQuest("QS-D05", "weekly", "hard", "Augmenter la jauge de joie de 75 points", [{ type: "joy_gauge", target: 75 }], 5),
  createQuest("QS-D06", "weekly", "hard", "Augmenter la jauge d'énergie de 75 points", [{ type: "energy_gauge", target: 75 }], 5),
  createQuest("QS-D07", "weekly", "hard", "Augmenter la jauge d'hygiène de 75 points", [{ type: "hygiene_gauge", target: 75 }], 5),
  createQuest("QS-D08", "weekly", "hard", "Donner 5 fraises à un Pop'op", [{ type: "give_fraise", target: 5 }], 5),
  createQuest("QS-D09", "weekly", "hard", "Donner 5 cookies à un Pop'op", [{ type: "give_cookie", target: 5 }], 5),
  createQuest("QS-D10", "weekly", "hard", "Donner 3 gâteaux à un Pop'op", [{ type: "give_gateau", target: 3 }], 5),
  createQuest("QS-D11", "weekly", "hard", "Terminer 8 mini-jeux", [{ type: "finish_minigame", target: 8 }], 5),
  createQuest("QS-D12", "weekly", "hard", "Gagner 4 mini-jeux", [{ type: "win_minigame", target: 4 }], 5),
  createQuest("QS-D13", "weekly", "hard", "Terminer 3 mini-jeux avec un ami", [{ type: "finish_minigame_with_friend", target: 3 }], 5, "friends"),
  createQuest("QS-D14", "weekly", "hard", "Gagner 200 XP de profil", [{ type: "gain_profile_xp", target: 200 }], 5),
  createQuest("QS-D15", "weekly", "hard", "Faire gagner 1 niveau au Pop'op ciblé", [{ type: "level_up_popop", target: 1 }], 5),
  createQuest("QS-D16", "weekly", "hard", "Effectuer 3 achats payants en boutique", [{ type: "purchase_paid", target: 3 }], 5),
  createQuest("QS-D17", "weekly", "hard", "Dépenser 150 pièces en boutique", [{ type: "spend_coins", target: 150 }], 5),
  createQuest("QS-D18", "weekly", "hard", "Acheter 3 remèdes", [{ type: "buy_remedy", target: 3 }], 5),
  createQuest("QS-D19", "weekly", "hard", "Visiter 4 lieux accessibles", [{ type: "visit_place", target: 4 }], 5),
  createQuest("QS-D20", "weekly", "hard", "Terminer 3 dialogues avec des PNJ", [{ type: "complete_npc_dialogue", target: 3 }], 5),
];

const MONTHLY_EASY: Quest[] = [
  createQuest("QM-F01", "monthly", "easy", "Nourrir un Pop'op 10 fois", [{ type: "feed", target: 10 }]),
  createQuest("QM-F02", "monthly", "easy", "Caresser un Pop'op 20 fois", [{ type: "pet", target: 20 }]),
  createQuest("QM-F03", "monthly", "easy", "Laver un Pop'op 5 fois", [{ type: "wash", target: 5 }]),
  createQuest("QM-F04", "monthly", "easy", "Jouer avec un Pop'op 8 fois", [{ type: "play", target: 8 }]),
  createQuest("QM-F05", "monthly", "easy", "Augmenter la jauge de joie de 50 points", [{ type: "joy_gauge", target: 50 }]),
  createQuest("QM-F06", "monthly", "easy", "Augmenter la jauge d'énergie de 50 points", [{ type: "energy_gauge", target: 50 }]),
  createQuest("QM-F07", "monthly", "easy", "Augmenter la jauge d'hygiène de 50 points", [{ type: "hygiene_gauge", target: 50 }]),
  createQuest("QM-F08", "monthly", "easy", "Donner 5 fraises à un Pop'op", [{ type: "give_fraise", target: 5 }]),
  createQuest("QM-F09", "monthly", "easy", "Donner 5 cookies à un Pop'op", [{ type: "give_cookie", target: 5 }]),
  createQuest("QM-F10", "monthly", "easy", "Donner 3 gâteaux à un Pop'op", [{ type: "give_gateau", target: 3 }]),
  createQuest("QM-F11", "monthly", "easy", "Terminer 5 mini-jeux", [{ type: "finish_minigame", target: 5 }]),
  createQuest("QM-F12", "monthly", "easy", "Gagner 3 mini-jeux", [{ type: "win_minigame", target: 3 }]),
  createQuest("QM-F13", "monthly", "easy", "Terminer 2 mini-jeux avec un ami", [{ type: "finish_minigame_with_friend", target: 2 }], undefined, "friends"),
  createQuest("QM-F14", "monthly", "easy", "Gagner 150 XP de profil", [{ type: "gain_profile_xp", target: 150 }]),
  createQuest("QM-F15", "monthly", "easy", "Faire gagner 1 niveau au Pop'op ciblé", [{ type: "level_up_popop", target: 1 }]),
  createQuest("QM-F16", "monthly", "easy", "Effectuer 3 achats payants en boutique", [{ type: "purchase_paid", target: 3 }]),
  createQuest("QM-F17", "monthly", "easy", "Dépenser 150 pièces en boutique", [{ type: "spend_coins", target: 150 }]),
  createQuest("QM-F18", "monthly", "easy", "Acheter 2 remèdes", [{ type: "buy_remedy", target: 2 }]),
  createQuest("QM-F19", "monthly", "easy", "Visiter 4 lieux accessibles", [{ type: "visit_place", target: 4 }]),
  createQuest("QM-F20", "monthly", "easy", "Terminer 4 dialogues avec des PNJ", [{ type: "complete_npc_dialogue", target: 4 }]),
];

const MONTHLY_MEDIUM: Quest[] = [
  createQuest("QM-M01", "monthly", "medium", "Nourrir un Pop'op 20 fois", [{ type: "feed", target: 20 }]),
  createQuest("QM-M02", "monthly", "medium", "Caresser un Pop'op 40 fois", [{ type: "pet", target: 40 }]),
  createQuest("QM-M03", "monthly", "medium", "Laver un Pop'op 10 fois", [{ type: "wash", target: 10 }]),
  createQuest("QM-M04", "monthly", "medium", "Jouer avec un Pop'op 15 fois", [{ type: "play", target: 15 }]),
  createQuest("QM-M05", "monthly", "medium", "Augmenter la jauge de joie de 100 points", [{ type: "joy_gauge", target: 100 }]),
  createQuest("QM-M06", "monthly", "medium", "Augmenter la jauge d'énergie de 100 points", [{ type: "energy_gauge", target: 100 }]),
  createQuest("QM-M07", "monthly", "medium", "Augmenter la jauge d'hygiène de 100 points", [{ type: "hygiene_gauge", target: 100 }]),
  createQuest("QM-M08", "monthly", "medium", "Donner 10 fraises à un Pop'op", [{ type: "give_fraise", target: 10 }]),
  createQuest("QM-M09", "monthly", "medium", "Donner 10 cookies à un Pop'op", [{ type: "give_cookie", target: 10 }]),
  createQuest("QM-M10", "monthly", "medium", "Donner 6 gâteaux à un Pop'op", [{ type: "give_gateau", target: 6 }]),
  createQuest("QM-M11", "monthly", "medium", "Terminer 10 mini-jeux", [{ type: "finish_minigame", target: 10 }]),
  createQuest("QM-M12", "monthly", "medium", "Gagner 6 mini-jeux", [{ type: "win_minigame", target: 6 }]),
  createQuest("QM-M13", "monthly", "medium", "Terminer 5 mini-jeux avec un ami", [{ type: "finish_minigame_with_friend", target: 5 }], undefined, "friends"),
  createQuest("QM-M14", "monthly", "medium", "Gagner 250 XP de profil", [{ type: "gain_profile_xp", target: 250 }]),
  createQuest("QM-M15", "monthly", "medium", "Faire gagner 2 niveaux au Pop'op ciblé", [{ type: "level_up_popop", target: 2 }]),
  createQuest("QM-M16", "monthly", "medium", "Effectuer 5 achats payants en boutique", [{ type: "purchase_paid", target: 5 }]),
  createQuest("QM-M17", "monthly", "medium", "Dépenser 250 pièces en boutique", [{ type: "spend_coins", target: 250 }]),
  createQuest("QM-M18", "monthly", "medium", "Acheter 4 remèdes", [{ type: "buy_remedy", target: 4 }]),
  createQuest("QM-M19", "monthly", "medium", "Visiter 5 lieux accessibles", [{ type: "visit_place", target: 5 }]),
  createQuest("QM-M20", "monthly", "medium", "Terminer 5 dialogues avec des PNJ", [{ type: "complete_npc_dialogue", target: 5 }]),
];

const MONTHLY_HARD: Quest[] = [
  createQuest("QM-D01", "monthly", "hard", "Nourrir un Pop'op 30 fois", [{ type: "feed", target: 30 }], 5),
  createQuest("QM-D02", "monthly", "hard", "Caresser un Pop'op 60 fois", [{ type: "pet", target: 60 }], 5),
  createQuest("QM-D03", "monthly", "hard", "Laver un Pop'op 15 fois", [{ type: "wash", target: 15 }], 5),
  createQuest("QM-D04", "monthly", "hard", "Jouer avec un Pop'op 25 fois", [{ type: "play", target: 25 }], 5),
  createQuest("QM-D05", "monthly", "hard", "Augmenter la jauge de joie de 150 points", [{ type: "joy_gauge", target: 150 }], 5),
  createQuest("QM-D06", "monthly", "hard", "Augmenter la jauge d'énergie de 150 points", [{ type: "energy_gauge", target: 150 }], 5),
  createQuest("QM-D07", "monthly", "hard", "Augmenter la jauge d'hygiène de 150 points", [{ type: "hygiene_gauge", target: 150 }], 5),
  createQuest("QM-D08", "monthly", "hard", "Donner 15 fraises à un Pop'op", [{ type: "give_fraise", target: 15 }], 5),
  createQuest("QM-D09", "monthly", "hard", "Donner 15 cookies à un Pop'op", [{ type: "give_cookie", target: 15 }], 5),
  createQuest("QM-D10", "monthly", "hard", "Donner 10 gâteaux à un Pop'op", [{ type: "give_gateau", target: 10 }], 5),
  createQuest("QM-D11", "monthly", "hard", "Terminer 15 mini-jeux", [{ type: "finish_minigame", target: 15 }], 5),
  createQuest("QM-D12", "monthly", "hard", "Gagner 10 mini-jeux", [{ type: "win_minigame", target: 10 }], 5),
  createQuest("QM-D13", "monthly", "hard", "Terminer 8 mini-jeux avec un ami", [{ type: "finish_minigame_with_friend", target: 8 }], 5, "friends"),
  createQuest("QM-D14", "monthly", "hard", "Gagner 400 XP de profil", [{ type: "gain_profile_xp", target: 400 }], 5),
  createQuest("QM-D15", "monthly", "hard", "Faire gagner 3 niveaux au Pop'op ciblé", [{ type: "level_up_popop", target: 3 }], 5),
  createQuest("QM-D16", "monthly", "hard", "Effectuer 8 achats payants en boutique", [{ type: "purchase_paid", target: 8 }], 5),
  createQuest("QM-D17", "monthly", "hard", "Dépenser 400 pièces en boutique", [{ type: "spend_coins", target: 400 }], 5),
  createQuest("QM-D18", "monthly", "hard", "Acheter 6 remèdes", [{ type: "buy_remedy", target: 6 }], 5),
  createQuest("QM-D19", "monthly", "hard", "Visiter 8 lieux accessibles", [{ type: "visit_place", target: 8 }], 5),
  createQuest("QM-D20", "monthly", "hard", "Terminer 8 dialogues avec des PNJ", [{ type: "complete_npc_dialogue", target: 8 }], 5),
];

export const QUEST_CATALOGUE: QuestCatalogue = {
  daily: { easy: DAILY_EASY, medium: DAILY_MEDIUM, hard: DAILY_HARD },
  weekly: { easy: WEEKLY_EASY, medium: WEEKLY_MEDIUM, hard: WEEKLY_HARD },
  monthly: { easy: MONTHLY_EASY, medium: MONTHLY_MEDIUM, hard: MONTHLY_HARD },
};

export function getAllQuestsForPeriod(period: QuestPeriod): Quest[] {
  const cat = QUEST_CATALOGUE[period];
  return [...cat.easy, ...cat.medium, ...cat.hard];
}

export function getQuestsByDifficulty(period: QuestPeriod, difficulty: QuestDifficulty): Quest[] {
  return QUEST_CATALOGUE[period][difficulty];
}

export function getQuestById(id: string): Quest | undefined {
  for (const period of ["daily", "weekly", "monthly"] as QuestPeriod[]) {
    for (const difficulty of ["easy", "medium", "hard"] as QuestDifficulty[]) {
      const found = QUEST_CATALOGUE[period][difficulty].find((q) => q.id === id);
      if (found) return found;
    }
  }
  return undefined;
}