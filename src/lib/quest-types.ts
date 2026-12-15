export type QuestPeriod = "daily" | "weekly" | "monthly";
export type QuestDifficulty = "easy" | "medium" | "hard";
export type QuestStatus = "available" | "active" | "completed" | "claimed";

export type QuestObjectiveType =
  | "feed"
  | "pet"
  | "wash"
  | "play"
  | "joy_gauge"
  | "energy_gauge"
  | "hygiene_gauge"
  | "give_fraise"
  | "give_cookie"
  | "give_pomme"
  | "give_gateau"
  | "finish_minigame"
  | "win_minigame"
  | "finish_minigame_with_friend"
  | "gain_profile_xp"
  | "level_up_popop"
  | "purchase_paid"
  | "spend_coins"
  | "buy_remedy"
  | "visit_place"
  | "complete_npc_dialogue"
  | "login";

export interface QuestObjective {
  type: QuestObjectiveType;
  target: number;
  metadata?: Record<string, unknown>;
}

export interface QuestRewards {
  profileXp: number;
  coins: number;
  diamonds: number;
  bonusItems?: string[];
}

export interface Quest {
  id: string;
  period: QuestPeriod;
  difficulty: QuestDifficulty;
  title: string;
  description: string;
  objectives: QuestObjective[];
  rewards: QuestRewards;
  minProfileLevel?: number;
  requiredFeature?: string;
}

export interface ActiveQuest {
  questId: string;
  quest: Quest;
  status: QuestStatus;
  progress: Record<string, number>;
  startedAt: number;
  completedAt?: number;
  claimedAt?: number;
}

export interface QuestState {
  daily: ActiveQuest[];
  weekly: ActiveQuest[];
  monthly: ActiveQuest[];
  map: ActiveQuest[];
  lastDailyReset: number;
  lastWeeklyReset: number;
  lastMonthlyReset: number;
  recentHistory: { questId: string; period: QuestPeriod; timestamp: number }[];
}

export interface QuestCatalogue {
  daily: { easy: Quest[]; medium: Quest[]; hard: Quest[] };
  weekly: { easy: Quest[]; medium: Quest[]; hard: Quest[] };
  monthly: { easy: Quest[]; medium: Quest[]; hard: Quest[] };
}

export const QUEST_PERIOD_CONFIG = {
  daily: { maxActive: 5, easyProb: 0.7, mediumProb: 0.25, hardProb: 0.05 },
  weekly: { maxActive: 8, easyProb: 0.55, mediumProb: 0.35, hardProb: 0.1 },
  monthly: { maxActive: 2, easyProb: 0.4, mediumProb: 0.45, hardProb: 0.15 },
} as const;

export const QUEST_REWARDS_CONFIG = {
  daily: { easy: { profileXp: 20, coins: 10, diamonds: 0 }, medium: { profileXp: 35, coins: 20, diamonds: 0 }, hard: { profileXp: 50, coins: 35, diamonds: 1 } },
  weekly: { easy: { profileXp: 40, coins: 30, diamonds: 0 }, medium: { profileXp: 65, coins: 60, diamonds: 1 }, hard: { profileXp: 85, coins: 90, diamonds: 2 } },
  monthly: { easy: { profileXp: 60, coins: 75, diamonds: 1 }, medium: { profileXp: 90, coins: 125, diamonds: 2 }, hard: { profileXp: 120, coins: 200, diamonds: 3 } },
} as const;

export const BONUS_ITEM_PROBABILITY = {
  daily: { easy: { prob: 0.1, count: [1, 1] }, medium: { prob: 0.2, count: [1, 1] }, hard: { prob: 0.3, count: [1, 2] } },
  weekly: { easy: { prob: 0.15, count: [1, 1] }, medium: { prob: 0.3, count: [1, 3] }, hard: { prob: 0.45, count: [1, 3] } },
  monthly: { easy: { prob: 0.2, count: [1, 1] }, medium: { prob: 0.4, count: [1, 3] }, hard: { prob: 0.6, count: [1, 5] } },
} as const;

export const HARD_QUEST_UNLOCK_LEVEL = 5;

export const MILESTONE_THRESHOLDS = [0.25, 0.5, 0.75, 1.0] as const;
export type MilestoneThreshold = (typeof MILESTONE_THRESHOLDS)[number];