import type {
  Quest,
  QuestPeriod,
  QuestDifficulty,
  QuestStatus,
  ActiveQuest,
  QuestState,
  QuestObjective,
  QuestObjectiveType,
} from "./quest-types";
import {
  QUEST_PERIOD_CONFIG,
  QUEST_REWARDS_CONFIG,
  BONUS_ITEM_PROBABILITY,
  HARD_QUEST_UNLOCK_LEVEL,
  MILESTONE_THRESHOLDS,
} from "./quest-types";
import { QUEST_CATALOGUE, getQuestsByDifficulty } from "./quest-catalogue";

export { QUEST_CATALOGUE, getQuestsByDifficulty } from "./quest-catalogue";
export { QUEST_PERIOD_CONFIG, HARD_QUEST_UNLOCK_LEVEL } from "./quest-types";
export type { QuestState, ActiveQuest, QuestPeriod, QuestDifficulty, QuestStatus, QuestObjective, QuestObjectiveType, Quest } from "./quest-types";

const QUEST_STATE_KEY = "popop-quests-v1";
const MAX_HISTORY = 50;

function getLocalNow(): Date {
  return new Date();
}

function getStartOfDay(date: Date = getLocalNow()): number {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function getStartOfWeek(date: Date = getLocalNow()): number {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function getStartOfMonth(date: Date = getLocalNow()): number {
  const d = new Date(date);
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function isNewPeriod(lastReset: number, period: QuestPeriod): boolean {
  const now = Date.now();
  switch (period) {
    case "daily":
      return getStartOfDay(new Date(lastReset)) < getStartOfDay(new Date(now));
    case "weekly":
      return getStartOfWeek(new Date(lastReset)) < getStartOfWeek(new Date(now));
    case "monthly":
      return getStartOfMonth(new Date(lastReset)) < getStartOfMonth(new Date(now));
  }
}

function loadQuestState(): QuestState | null {
  try {
    const raw = localStorage.getItem(QUEST_STATE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed as QuestState;
  } catch {
    return null;
  }
}

function saveQuestState(state: QuestState): void {
  try {
    localStorage.setItem(QUEST_STATE_KEY, JSON.stringify(state));
  } catch {
  }
}

function getDefaultQuestState(): QuestState {
  const now = Date.now();
  return {
    daily: [],
    weekly: [],
    monthly: [],
    map: [],
    lastDailyReset: now,
    lastWeeklyReset: now,
    lastMonthlyReset: now,
    recentHistory: [],
  };
}

function weightedRandomDifficulty(
  period: QuestPeriod,
  profileLevel: number,
): QuestDifficulty {
  const config = QUEST_PERIOD_CONFIG[period];
  const canAccessHard = profileLevel >= HARD_QUEST_UNLOCK_LEVEL;

  let easyProb = config.easyProb;
  let mediumProb = config.mediumProb;
  let hardProb = canAccessHard ? config.hardProb : 0;

  if (!canAccessHard) {
    const total = easyProb + mediumProb;
    easyProb = easyProb / total;
    mediumProb = mediumProb / total;
  }

  const rand = Math.random();
  if (rand < easyProb) return "easy";
  if (rand < easyProb + mediumProb) return "medium";
  return "hard";
}

function isQuestAvailable(quest: Quest, profileLevel: number, availableFeatures: string[]): boolean {
  if (quest.minProfileLevel && profileLevel < quest.minProfileLevel) return false;
  if (quest.requiredFeature && !availableFeatures.includes(quest.requiredFeature)) return false;
  return true;
}

function selectQuestsForPeriod(
  period: QuestPeriod,
  count: number,
  profileLevel: number,
  availableFeatures: string[],
  recentHistory: string[],
): Quest[] {
  const selected: Quest[] = [];
  const attempts = new Set<string>();
  const maxAttempts = 200;

  while (selected.length < count && attempts.size < maxAttempts) {
    const difficulty = weightedRandomDifficulty(period, profileLevel);
    const pool = (getQuestsByDifficulty(period, difficulty) ?? []).filter(
      (q) => isQuestAvailable(q, profileLevel, availableFeatures) && !recentHistory.includes(q.id) && !selected.some((s) => s.id === q.id),
    );

    if (pool.length === 0) {
      attempts.add(difficulty);
      if (attempts.size >= 3) break;
      continue;
    }

    const quest = pool[Math.floor(Math.random() * pool.length)]!;
    selected.push(quest);
  }

  // Fallback: if we couldn't select enough quests, fill using weighted random from remaining available
  if (selected.length < count) {
    const allAvailable: Quest[] = [];
    for (const difficulty of ["easy", "medium", "hard"] as QuestDifficulty[]) {
      const pool = (getQuestsByDifficulty(period, difficulty) ?? []).filter(
        (q) => isQuestAvailable(q, profileLevel, availableFeatures) && !recentHistory.includes(q.id) && !selected.some((s) => s.id === q.id),
      );
      allAvailable.push(...pool);
    }

    // Use weighted random based on period config for fallback too
    while (selected.length < count && allAvailable.length > 0) {
      const difficulty = weightedRandomDifficulty(period, profileLevel);
      const pool = allAvailable.filter((q) => q.difficulty === difficulty);
      if (pool.length === 0) continue;
      const quest = pool[Math.floor(Math.random() * pool.length)]!;
      selected.push(quest);
      // Remove from allAvailable to avoid duplicates
      const idx = allAvailable.findIndex((q) => q.id === quest.id);
      if (idx >= 0) allAvailable.splice(idx, 1);
    }

    // Final fallback: any remaining if weighted didn't fill (should be rare)
    if (selected.length < count) {
      for (const quest of allAvailable) {
        if (selected.length >= count) break;
        selected.push(quest);
      }
    }
  }

  return selected;
}

function createActiveQuest(quest: Quest): ActiveQuest {
  const progress: Record<string, number> = {};
  for (const obj of quest.objectives) {
    progress[obj.type] = 0;
  }
  return {
    questId: quest.id,
    quest,
    status: "active",
    progress,
    startedAt: Date.now(),
  };
}

function checkAndUpdateProgress(
  activeQuest: ActiveQuest,
  objectiveType: QuestObjectiveType,
  amount: number = 1,
): boolean {
  const objective = activeQuest.quest.objectives.find((o) => o.type === objectiveType);
  if (!objective) return false;

  const current = activeQuest.progress[objectiveType] ?? 0;
  const next = Math.min(current + amount, objective.target);
  const wasComplete = current >= objective.target;
  const isComplete = next >= objective.target;

  activeQuest.progress[objectiveType] = next;

  if (!wasComplete && isComplete) {
    const allComplete = activeQuest.quest.objectives.every(
      (o) => (activeQuest.progress[o.type] ?? 0) >= o.target,
    );
    if (allComplete) {
      activeQuest.status = "completed";
      activeQuest.completedAt = Date.now();
    }
    return true;
  }
  return false;
}

function calculateOverallProgress(activeQuest: ActiveQuest): number {
  const objectives = activeQuest.quest.objectives;
  if (objectives.length === 0) return 1;

  let totalProgress = 0;
  for (const obj of objectives) {
    const current = activeQuest.progress[obj.type] ?? 0;
    totalProgress += Math.min(current / obj.target, 1);
  }
  return totalProgress / objectives.length;
}

function getMilestoneRewards(
  period: QuestPeriod,
  difficulty: QuestDifficulty,
  threshold: number,
): { profileXp: number; coins: number; diamonds: number } {
  const base = QUEST_REWARDS_CONFIG[period][difficulty];
  const ratio = threshold;
  return {
    profileXp: Math.round(base.profileXp * ratio),
    coins: Math.round(base.coins * ratio),
    diamonds: Math.round(base.diamonds * ratio),
  };
}

function rollBonusItems(period: QuestPeriod, difficulty: QuestDifficulty): string[] {
  const config = BONUS_ITEM_PROBABILITY[period][difficulty];
  if (Math.random() >= config.prob) return [];

  const [min, max] = config.count;
  const count = Math.floor(Math.random() * (max - min + 1)) + min;
  const availableItems = ["fraise", "pomme", "cookie", "gateau", "remedy"] as const;
  const items: string[] = [];
  for (let i = 0; i < count; i++) {
    items.push(availableItems[Math.floor(Math.random() * availableItems.length)]);
  }
  return items;
}

function addToHistory(state: QuestState, questId: string, period: QuestPeriod): void {
  state.recentHistory.unshift({ questId, period, timestamp: Date.now() });
  if (state.recentHistory.length > MAX_HISTORY) {
    state.recentHistory = state.recentHistory.slice(0, MAX_HISTORY);
  }
}

export function initializeQuests(profileLevel: number, availableFeatures: string[] = []): QuestState {
  let state = loadQuestState();
  if (!state) {
    state = getDefaultQuestState();
  }

  // Defensive: ensure state has all required arrays
  state.daily ??= [];
  state.weekly ??= [];
  state.monthly ??= [];
  state.map ??= [];
  state.recentHistory ??= [];
  state.lastDailyReset ??= Date.now();
  state.lastWeeklyReset ??= Date.now();
  state.lastMonthlyReset ??= Date.now();

  const now = Date.now();
  let changed = false;

  if (isNewPeriod(state.lastDailyReset, "daily")) {
    state.daily = [];
    state.lastDailyReset = getStartOfDay(new Date(now));
    changed = true;
  }
  if (isNewPeriod(state.lastWeeklyReset, "weekly")) {
    state.weekly = [];
    state.lastWeeklyReset = getStartOfWeek(new Date(now));
    changed = true;
  }
  if (isNewPeriod(state.lastMonthlyReset, "monthly")) {
    state.monthly = [];
    state.lastMonthlyReset = getStartOfMonth(new Date(now));
    changed = true;
  }

  const recentIds = state.recentHistory.map((h) => h.questId);

  if (state.daily.length === 0) {
    const selected = selectQuestsForPeriod("daily", QUEST_PERIOD_CONFIG.daily.maxActive, profileLevel, availableFeatures, recentIds);
    state.daily = selected.map(createActiveQuest);
    for (const q of state.daily) addToHistory(state, q.questId, "daily");
    changed = true;
  }
  if (state.weekly.length === 0) {
    const selected = selectQuestsForPeriod("weekly", QUEST_PERIOD_CONFIG.weekly.maxActive, profileLevel, availableFeatures, recentIds);
    state.weekly = selected.map(createActiveQuest);
    for (const q of state.weekly) addToHistory(state, q.questId, "weekly");
    changed = true;
  }
  if (state.monthly.length === 0) {
    const selected = selectQuestsForPeriod("monthly", QUEST_PERIOD_CONFIG.monthly.maxActive, profileLevel, availableFeatures, recentIds);
    state.monthly = selected.map(createActiveQuest);
    for (const q of state.monthly) addToHistory(state, q.questId, "monthly");
    changed = true;
  }

  if (changed) saveQuestState(state);
  // Ensure we always return a valid state
  return state ?? getDefaultQuestState();
}

export function getQuestState(): QuestState {
  const state = loadQuestState();
  return state ?? getDefaultQuestState();
}

export function recordQuestAction(
  objectiveType: QuestObjectiveType,
  amount: number = 1,
  metadata?: Record<string, unknown>,
): { updated: ActiveQuest[]; newlyCompleted: ActiveQuest[] } {
  const state = getQuestState();
  const updated: ActiveQuest[] = [];
  const newlyCompleted: ActiveQuest[] = [];

  for (const period of ["daily", "weekly", "monthly"] as QuestPeriod[]) {
    const quests = state[period];
    for (const activeQuest of quests) {
      if (activeQuest.status !== "active") continue;

      const objective = activeQuest.quest.objectives.find((o) => o.type === objectiveType);
      if (!objective) continue;

      if (metadata && objective.metadata) {
        let match = true;
        for (const [key, value] of Object.entries(objective.metadata)) {
          if (metadata[key] !== value) {
            match = false;
            break;
          }
        }
        if (!match) continue;
      }

      const currentStatus = activeQuest.status;
      const wasComplete = currentStatus === "completed";
      checkAndUpdateProgress(activeQuest, objectiveType, amount);

      if (!wasComplete && activeQuest.status === "completed") {
        newlyCompleted.push(activeQuest);
      }
      if (activeQuest.status === "active" || activeQuest.status === "completed") {
        updated.push(activeQuest);
      }
    }
  }

  saveQuestState(state);
  return { updated, newlyCompleted };
}

export function claimQuestReward(questId: string): { success: boolean; rewards?: { profileXp: number; coins: number; diamonds: number; bonusItems: string[] }; error?: string } {
  const state = getQuestState();

  for (const period of ["daily", "weekly", "monthly"] as QuestPeriod[]) {
    const quests = state[period];
    const index = quests.findIndex((q) => q.questId === questId);
    if (index === -1) continue;

    const activeQuest = quests[index];
    if (!activeQuest) continue;
    
    // Auto-complete if all objectives are met but status is still active
    if (activeQuest.status === "active") {
      const allComplete = activeQuest.quest.objectives.every(
        (o) => (activeQuest.progress[o.type] ?? 0) >= o.target,
      );
      if (allComplete) {
        activeQuest.status = "completed";
        activeQuest.completedAt = Date.now();
      }
    }
    
    if (activeQuest.status === "claimed") {
      return { success: false, error: "Already claimed" };
    }
    if (activeQuest.status !== "completed") {
      return { success: false, error: "Quest not completed" };
    }

    activeQuest.status = "claimed";
    activeQuest.claimedAt = Date.now();

    const baseRewards = QUEST_REWARDS_CONFIG[period][activeQuest.quest.difficulty];
    const bonusItems = rollBonusItems(period, activeQuest.quest.difficulty);

    saveQuestState(state);
    return {
      success: true,
      rewards: { ...baseRewards, bonusItems },
    };
  }

  return { success: false, error: "Quest not found" };
}

export function claimMilestoneReward(
  questId: string,
  threshold: number,
): { success: boolean; rewards?: { profileXp: number; coins: number; diamonds: number }; error?: string } {
  const state = getQuestState();

  for (const period of ["daily", "weekly", "monthly"] as QuestPeriod[]) {
    const quests = state[period];
    const activeQuest = quests.find((q) => q.questId === questId);
    if (!activeQuest) continue;

    const progress = calculateOverallProgress(activeQuest);
    if (progress < threshold) {
      return { success: false, error: "Milestone not reached" };
    }

    const milestoneKey = `milestone_${threshold}`;
    const milestoneClaimed = (activeQuest as unknown as Record<string, unknown>)[milestoneKey];
    if (milestoneClaimed) {
      return { success: false, error: "Milestone already claimed" };
    }

    (activeQuest as unknown as Record<string, unknown>)[milestoneKey] = true;

    const rewards = getMilestoneRewards(period, activeQuest.quest.difficulty, threshold);
    saveQuestState(state);
    return { success: true, rewards };
  }

  return { success: false, error: "Quest not found" };
}

export function acceptQuest(questId: string, period: QuestPeriod): boolean {
  const state = getQuestState();
  const quests = state[period];
  const existing = quests.find((q) => q.questId === questId);
  if (existing) return false;

  const quest = QUEST_CATALOGUE[period].easy.find((q) => q.id === questId) ??
    QUEST_CATALOGUE[period].medium.find((q) => q.id === questId) ??
    QUEST_CATALOGUE[period].hard.find((q) => q.id === questId);

  if (!quest) return false;

  const activeQuest = createActiveQuest(quest);
  quests.push(activeQuest);
  addToHistory(state, questId, period);
  saveQuestState(state);
  return true;
}

export function getActiveQuests(period: QuestPeriod): ActiveQuest[] {
  const state = getQuestState();
  return state[period].filter((q) => q.status === "active" || q.status === "completed");
}

export function getAllActiveQuests(): { daily: ActiveQuest[]; weekly: ActiveQuest[]; monthly: ActiveQuest[] } {
  const state = getQuestState();
  return {
    daily: state.daily.filter((q) => q.status === "active" || q.status === "completed"),
    weekly: state.weekly.filter((q) => q.status === "active" || q.status === "completed"),
    monthly: state.monthly.filter((q) => q.status === "active" || q.status === "completed"),
  };
}

export function getQuestProgress(questId: string): number {
  const state = getQuestState();
  for (const period of ["daily", "weekly", "monthly"] as QuestPeriod[]) {
    const activeQuest = state[period].find((q) => q.questId === questId);
    if (activeQuest) return calculateOverallProgress(activeQuest);
  }
  return 0;
}

export function resetQuestState(): void {
  localStorage.removeItem(QUEST_STATE_KEY);
}

export function migrateQuestState(oldSave: Record<string, unknown>): QuestState {
  const state = loadQuestState();
  if (state) return state;
  return getDefaultQuestState();
}