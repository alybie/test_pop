import { describe, expect, it, beforeEach, vi } from "vitest";
import {
  initializeQuests,
  getQuestState,
  recordQuestAction,
  claimQuestReward,
  claimMilestoneReward,
  acceptQuest,
  getActiveQuests,
  getAllActiveQuests,
  getQuestProgress,
  resetQuestState,
  QUEST_CATALOGUE,
  QUEST_PERIOD_CONFIG,
  HARD_QUEST_UNLOCK_LEVEL,
} from "../lib/quest-engine";
import type { QuestPeriod, QuestDifficulty } from "../lib/quest-types";

const TEST_PROFILE_LEVEL = 10;
const TEST_FEATURES = ["friends"];

function setupTest() {
  resetQuestState();
  localStorage.clear();
  return initializeQuests(TEST_PROFILE_LEVEL, TEST_FEATURES);
}

describe("Quest Engine - Initialization", () => {
  beforeEach(() => {
    resetQuestState();
    localStorage.clear();
  });

  it("creates correct number of quests per period", () => {
    const state = initializeQuests(TEST_PROFILE_LEVEL, TEST_FEATURES);
    expect(state.daily.length).toBe(QUEST_PERIOD_CONFIG.daily.maxActive);
    expect(state.weekly.length).toBe(QUEST_PERIOD_CONFIG.weekly.maxActive);
    expect(state.monthly.length).toBe(QUEST_PERIOD_CONFIG.monthly.maxActive);
  });

  it("only includes available quests (level check)", () => {
    const state = initializeQuests(3, TEST_FEATURES);
    for (const q of [...state.daily, ...state.weekly, ...state.monthly]) {
      expect(q.quest.minProfileLevel ?? 0).toBeLessThanOrEqual(3);
    }
  });

  it("allows hard quests at level 5+ (not guaranteed, respects probabilities)", () => {
    // Run multiple times to verify hard quests can appear when level >= 5
    let foundHardQuest = false;
    for (let i = 0; i < 50; i++) {
      resetQuestState();
      localStorage.clear();
      const state = initializeQuests(5, TEST_FEATURES);
      const hasHard = [...state.daily, ...state.weekly, ...state.monthly].some(
        (q) => q.quest.difficulty === "hard",
      );
      if (hasHard) {
        foundHardQuest = true;
        break;
      }
    }
    // Hard quests should be possible at level 5+ but not guaranteed (5-15% probability per period)
    expect(foundHardQuest).toBe(true);
  });

  it("excludes hard quests below level 5", () => {
    const state = initializeQuests(4, TEST_FEATURES);
    const hasHard = [...state.daily, ...state.weekly, ...state.monthly].some((q) => q.quest.difficulty === "hard");
    expect(hasHard).toBe(false);
  });

  it("excludes quests requiring unavailable features", () => {
    const state = initializeQuests(10, []);
    const hasFriendQuest = [...state.daily, ...state.weekly, ...state.monthly].some((q) => q.quest.requiredFeature === "friends");
    expect(hasFriendQuest).toBe(false);
  });

  it("allows friend quests when feature available (not guaranteed)", () => {
    // Run multiple times to verify friend quests can appear when feature is available
    let foundFriendQuest = false;
    for (let i = 0; i < 20; i++) {
      resetQuestState();
      localStorage.clear();
      const state = initializeQuests(10, ["friends"]);
      const hasFriendQuest = [...state.daily, ...state.weekly, ...state.monthly].some(
        (q) => q.quest.requiredFeature === "friends",
      );
      if (hasFriendQuest) {
        foundFriendQuest = true;
        break;
      }
    }
    // Friend quests should be possible but not guaranteed (probabilistic)
    expect(foundFriendQuest).toBe(true);
  });

  it("persists state to localStorage", () => {
    initializeQuests(TEST_PROFILE_LEVEL, TEST_FEATURES);
    const raw = localStorage.getItem("popop-quests-v1");
    expect(raw).not.toBeNull();
    const parsed = JSON.parse(raw!);
    expect(parsed.daily.length).toBe(5);
  });
});

describe("Quest Engine - Progress Tracking", () => {
  beforeEach(() => {
    resetQuestState();
    localStorage.clear();
    initializeQuests(TEST_PROFILE_LEVEL, TEST_FEATURES);
  });

  it("records progress for matching objective", () => {
    const state = getQuestState();
    const dailyQuest = state.daily[0];
    const feedObj = dailyQuest.quest.objectives.find((o) => o.type === "feed");
    if (!feedObj) return;

    const { updated, newlyCompleted } = recordQuestAction("feed", 1);
    expect(updated.length).toBeGreaterThan(0);
    const updatedQuest = updated.find((q) => q.questId === dailyQuest.questId);
    expect(updatedQuest?.progress.feed).toBe(1);
  });

  it("does not record progress for non-matching objective", () => {
    const state = getQuestState();
    const dailyQuest = state.daily[0];
    const hasPet = dailyQuest.quest.objectives.some((o) => o.type === "pet");
    if (!hasPet) return;

    const { updated } = recordQuestAction("feed", 1);
    const updatedQuest = updated.find((q) => q.questId === dailyQuest.questId);
    if (updatedQuest) {
      expect(updatedQuest.progress.pet ?? 0).toBe(0);
    }
  });

  it("marks quest completed when all objectives met", () => {
    const state = getQuestState();
    const dailyQuest = state.daily.find((q) => q.quest.objectives.some((o) => o.type === "login"));
    if (!dailyQuest) return;

    const { newlyCompleted } = recordQuestAction("login", 1);
    expect(newlyCompleted.some((q) => q.questId === dailyQuest.questId)).toBe(true);
    
    // Re-fetch state to get updated quest object (loadQuestState creates new refs)
    const updatedState = getQuestState();
    const updatedQuest = updatedState.daily.find((q) => q.questId === dailyQuest.questId);
    expect(updatedQuest?.status).toBe("completed");
  });

  it("calculates overall progress correctly", () => {
    const state = getQuestState();
    const dailyQuest = state.daily[0];
    const feedObj = dailyQuest.quest.objectives.find((o) => o.type === "feed");
    if (!feedObj) return;

    recordQuestAction("feed", 1);
    const progress = getQuestProgress(dailyQuest.questId);
    expect(progress).toBeGreaterThan(0);
    expect(progress).toBeLessThanOrEqual(1);
  });

  it("tracks progress per objective independently", () => {
    const state = getQuestState();
    const multiQuest = state.daily.find((q) => q.quest.objectives.length > 1);
    if (!multiQuest) return;

    recordQuestAction("feed", 1);
    const updatedState = getQuestState();
    const updatedQuest = updatedState.daily.find((q) => q.questId === multiQuest.questId);
    expect(updatedQuest?.progress.feed).toBe(1);
    for (const obj of multiQuest.quest.objectives) {
      if (obj.type !== "feed") {
        expect(updatedQuest?.progress[obj.type] ?? 0).toBe(0);
      }
    }
  });
});

describe("Quest Engine - Rewards", () => {
  beforeEach(() => {
    resetQuestState();
    localStorage.clear();
    initializeQuests(TEST_PROFILE_LEVEL, TEST_FEATURES);
  });

  it("claims reward for completed quest", () => {
    const state = getQuestState();
    const dailyQuest = state.daily.find((q) => q.quest.objectives.some((o) => o.type === "login"));
    if (!dailyQuest) return;

    recordQuestAction("login", 1);
    const result = claimQuestReward(dailyQuest.questId);
    expect(result.success).toBe(true);
    expect(result.rewards).toBeDefined();
    expect(result.rewards!.profileXp).toBeGreaterThan(0);
  });

  it("prevents double claiming", () => {
    const state = getQuestState();
    const dailyQuest = state.daily.find((q) => q.quest.objectives.some((o) => o.type === "login"));
    if (!dailyQuest) return;

    recordQuestAction("login", 1);
    claimQuestReward(dailyQuest.questId);
    const second = claimQuestReward(dailyQuest.questId);
    expect(second.success).toBe(false);
    expect(second.error).toBe("Already claimed");
  });

  it("cannot claim incomplete quest", () => {
    const state = getQuestState();
    const dailyQuest = state.daily[0];
    const result = claimQuestReward(dailyQuest.questId);
    expect(result.success).toBe(false);
    expect(result.error).toBe("Quest not completed");
  });

  it("includes bonus items in rewards", () => {
    const state = getQuestState();
    const dailyQuest = state.daily.find((q) => q.quest.objectives.some((o) => o.type === "login"));
    if (!dailyQuest) return;

    recordQuestAction("login", 1);
    const result = claimQuestReward(dailyQuest.questId);
    expect(result.success).toBe(true);
    expect(Array.isArray(result.rewards!.bonusItems)).toBe(true);
  });
});

describe("Quest Engine - Milestones", () => {
  beforeEach(() => {
    resetQuestState();
    localStorage.clear();
    initializeQuests(TEST_PROFILE_LEVEL, TEST_FEATURES);
  });

  it("calculates milestone rewards proportionally", () => {
    const state = getQuestState();
    const dailyQuest = state.daily[0];
    
    // First, progress the quest to exactly 50%
    for (const obj of dailyQuest.quest.objectives) {
      const target = obj.target;
      const progressNeeded = Math.ceil(target * 0.5);
      recordQuestAction(obj.type, progressNeeded);
    }
    
    const result = claimMilestoneReward(dailyQuest.questId, 0.5);
    expect(result.success).toBe(true);
    expect(result.rewards).toBeDefined();
    
    const baseRewards = {
      profileXp: dailyQuest.quest.rewards.profileXp,
      coins: dailyQuest.quest.rewards.coins,
      diamonds: dailyQuest.quest.rewards.diamonds,
    };

    expect(result.rewards!.profileXp).toBe(Math.round(baseRewards.profileXp * 0.5));
    expect(result.rewards!.coins).toBe(Math.round(baseRewards.coins * 0.5));
    expect(result.rewards!.diamonds).toBe(Math.round(baseRewards.diamonds * 0.5));
  });

  it("unmet milestone credits no rewards and modifies no state", () => {
    const state = getQuestState();
    const dailyQuest = state.daily[0];
    const questId = dailyQuest.questId;
    
    // Store original state
    const originalHistoryLength = state.recentHistory.length;
    
    // Try to claim 50% milestone without any progress (should fail)
    const result = claimMilestoneReward(questId, 0.5);
    expect(result.success).toBe(false);
    expect(result.error).toBe("Milestone not reached");
    
    // Verify no rewards were credited
    expect(result.rewards).toBeUndefined();
    
    // Verify state was not modified
    const newState = getQuestState();
    const updatedQuest = newState.daily.find((q) => q.questId === questId);
    expect(updatedQuest).toBeDefined();
    expect(updatedQuest!.status).toBe("active"); // Still active, not completed/claimed
    
    // Verify history wasn't modified (no milestone claim recorded)
    expect(newState.recentHistory.length).toBe(originalHistoryLength);
    
    // Verify no milestone key was added to the quest
    const milestoneKey = "milestone_0.5";
    expect((updatedQuest as Record<string, unknown>)[milestoneKey]).toBeFalsy();
  });

  it("prevents double claiming milestone", () => {
    const state = getQuestState();
    const dailyQuest = state.daily[0];
    
    // Progress to 25%
    for (const obj of dailyQuest.quest.objectives) {
      const target = obj.target;
      const progressNeeded = Math.ceil(target * 0.25);
      recordQuestAction(obj.type, progressNeeded);
    }
    
    claimMilestoneReward(dailyQuest.questId, 0.25);
    const second = claimMilestoneReward(dailyQuest.questId, 0.25);
    expect(second.success).toBe(false);
  });

  it("rejects milestone not reached", () => {
    const state = getQuestState();
    const dailyQuest = state.daily[0];
    const result = claimMilestoneReward(dailyQuest.questId, 1.0);
    expect(result.success).toBe(false);
  });
});

describe("Quest Engine - Period Reset", () => {
  beforeEach(() => {
    resetQuestState();
    localStorage.clear();
  });

  it("detects new day for daily reset", () => {
    const past = Date.now() - 2 * 24 * 60 * 60 * 1000;
    localStorage.setItem("popop-quests-v1", JSON.stringify({
      daily: [{ questId: "old", quest: { id: "old", period: "daily", difficulty: "easy", title: "", description: "", objectives: [], rewards: { profileXp: 0, coins: 0, diamonds: 0 } }, status: "active", progress: {}, startedAt: past }],
      weekly: [],
      monthly: [],
      map: [],
      lastDailyReset: past,
      lastWeeklyReset: past,
      lastMonthlyReset: past,
      recentHistory: [],
    }));

    const state = initializeQuests(TEST_PROFILE_LEVEL, TEST_FEATURES);
    expect(state.daily.every((q) => q.questId !== "old")).toBe(true);
  });

  it("detects new week for weekly reset", () => {
    const past = Date.now() - 10 * 24 * 60 * 60 * 1000;
    localStorage.setItem("popop-quests-v1", JSON.stringify({
      daily: [],
      weekly: [{ questId: "old", quest: { id: "old", period: "weekly", difficulty: "easy", title: "", description: "", objectives: [], rewards: { profileXp: 0, coins: 0, diamonds: 0 } }, status: "active", progress: {}, startedAt: past }],
      monthly: [],
      map: [],
      lastDailyReset: Date.now(),
      lastWeeklyReset: past,
      lastMonthlyReset: Date.now(),
      recentHistory: [],
    }));

    const state = initializeQuests(TEST_PROFILE_LEVEL, TEST_FEATURES);
    expect(state.weekly.every((q) => q.questId !== "old")).toBe(true);
  });

  it("detects new month for monthly reset", () => {
    const past = Date.now() - 40 * 24 * 60 * 60 * 1000;
    localStorage.setItem("popop-quests-v1", JSON.stringify({
      daily: [],
      weekly: [],
      monthly: [{ questId: "old", quest: { id: "old", period: "monthly", difficulty: "easy", title: "", description: "", objectives: [], rewards: { profileXp: 0, coins: 0, diamonds: 0 } }, status: "active", progress: {}, startedAt: past }],
      map: [],
      lastDailyReset: Date.now(),
      lastWeeklyReset: Date.now(),
      lastMonthlyReset: past,
      recentHistory: [],
    }));

    const state = initializeQuests(TEST_PROFILE_LEVEL, TEST_FEATURES);
    expect(state.monthly.every((q) => q.questId !== "old")).toBe(true);
  });
});

describe("Quest Engine - Catalogue Integrity", () => {
  it("has exactly 20 quests per difficulty per period", () => {
    for (const period of ["daily", "weekly", "monthly"] as QuestPeriod[]) {
      for (const difficulty of ["easy", "medium", "hard"] as QuestDifficulty[]) {
        const quests = QUEST_CATALOGUE[period][difficulty];
        expect(quests.length).toBe(20);
      }
    }
  });

  it("all quests have valid IDs matching pattern", () => {
    for (const period of ["daily", "weekly", "monthly"] as QuestPeriod[]) {
      for (const difficulty of ["easy", "medium", "hard"] as QuestDifficulty[]) {
        for (const quest of QUEST_CATALOGUE[period][difficulty]) {
          expect(quest.id).toMatch(/^Q[JSM]-[FMD]\d{2}$/);
        }
      }
    }
  });

  it("all quests have correct period and difficulty", () => {
    for (const period of ["daily", "weekly", "monthly"] as QuestPeriod[]) {
      for (const difficulty of ["easy", "medium", "hard"] as QuestDifficulty[]) {
        for (const quest of QUEST_CATALOGUE[period][difficulty]) {
          expect(quest.period).toBe(period);
          expect(quest.difficulty).toBe(difficulty);
        }
      }
    }
  });

  it("hard quests have minProfileLevel = 5", () => {
    for (const period of ["daily", "weekly", "monthly"] as QuestPeriod[]) {
      for (const quest of QUEST_CATALOGUE[period].hard) {
        expect(quest.minProfileLevel).toBe(HARD_QUEST_UNLOCK_LEVEL);
      }
    }
  });

  it("friend quests have requiredFeature = 'friends'", () => {
    for (const period of ["daily", "weekly", "monthly"] as QuestPeriod[]) {
      for (const difficulty of ["easy", "medium", "hard"] as QuestDifficulty[]) {
        for (const quest of QUEST_CATALOGUE[period][difficulty]) {
          if (quest.objectives.some((o) => o.type === "finish_minigame_with_friend")) {
            expect(quest.requiredFeature).toBe("friends");
          }
        }
      }
    }
  });

  it("rewards match specification", () => {
    const expectedRewards = {
      daily: { easy: { profileXp: 20, coins: 10, diamonds: 0 }, medium: { profileXp: 35, coins: 20, diamonds: 0 }, hard: { profileXp: 50, coins: 35, diamonds: 1 } },
      weekly: { easy: { profileXp: 40, coins: 30, diamonds: 0 }, medium: { profileXp: 65, coins: 60, diamonds: 1 }, hard: { profileXp: 85, coins: 90, diamonds: 2 } },
      monthly: { easy: { profileXp: 60, coins: 75, diamonds: 1 }, medium: { profileXp: 90, coins: 125, diamonds: 2 }, hard: { profileXp: 120, coins: 200, diamonds: 3 } },
    };

    for (const period of ["daily", "weekly", "monthly"] as QuestPeriod[]) {
      for (const difficulty of ["easy", "medium", "hard"] as QuestDifficulty[]) {
        for (const quest of QUEST_CATALOGUE[period][difficulty]) {
          expect(quest.rewards.profileXp).toBe(expectedRewards[period][difficulty].profileXp);
          expect(quest.rewards.coins).toBe(expectedRewards[period][difficulty].coins);
          expect(quest.rewards.diamonds).toBe(expectedRewards[period][difficulty].diamonds);
        }
      }
    }
  });
});

describe("Quest Engine - Anti-repetition", () => {
  beforeEach(() => {
    resetQuestState();
    localStorage.clear();
  });

  it("avoids recently used quests", () => {
    const state = initializeQuests(TEST_PROFILE_LEVEL, TEST_FEATURES);
    const dailyIds = state.daily.map((q) => q.questId);
    const history = state.recentHistory.filter((h) => h.period === "daily").map((h) => h.questId);
    for (const id of dailyIds) {
      expect(history).toContain(id);
    }
  });

  it("history is capped", () => {
    const state = initializeQuests(TEST_PROFILE_LEVEL, TEST_FEATURES);
    expect(state.recentHistory.length).toBeLessThanOrEqual(50);
  });
});