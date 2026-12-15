import { useState, useEffect, useCallback, useMemo } from "react";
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
  type QuestState,
  type ActiveQuest,
  type QuestPeriod,
  type QuestDifficulty,
} from "../lib/quest-engine";

export function useQuests(profileLevel: number = 1, availableFeatures: string[] = []) {
  const [questState, setQuestState] = useState<QuestState | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const state = initializeQuests(profileLevel, availableFeatures);
    setQuestState(state);
    setIsInitialized(true);
  }, [profileLevel, availableFeatures]);

  useEffect(() => {
    const handleStorageChange = () => {
      const state = getQuestState();
      setQuestState(state);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const refreshState = useCallback(() => {
    const state = getQuestState();
    setQuestState(state);
  }, []);

  const recordAction = useCallback(
    (objectiveType: string, amount?: number, metadata?: Record<string, unknown>) => {
      const { updated, newlyCompleted } = recordQuestAction(
        objectiveType as any,
        amount ?? 1,
        metadata,
      );
      refreshState();
      return { updated, newlyCompleted };
    },
    [refreshState],
  );

  const claimReward = useCallback(
    (questId: string) => {
      const result = claimQuestReward(questId);
      refreshState();
      return result;
    },
    [refreshState],
  );

  const claimMilestone = useCallback(
    (questId: string, threshold: number) => {
      const result = claimMilestoneReward(questId, threshold);
      refreshState();
      return result;
    },
    [refreshState],
  );

  const accept = useCallback(
    (questId: string, period: QuestPeriod) => {
      const success = acceptQuest(questId, period);
      if (success) refreshState();
      return success;
    },
    [refreshState],
  );

  const activeQuests = useMemo(() => {
    if (!questState) return { daily: [], weekly: [], monthly: [] };
    return getAllActiveQuests();
  }, [questState]);

  const periodQuests = useMemo(() => {
    if (!questState) return { daily: [], weekly: [], monthly: [] };
    return {
      daily: getActiveQuests("daily"),
      weekly: getActiveQuests("weekly"),
      monthly: getActiveQuests("monthly"),
    };
  }, [questState]);

  const getProgress = useCallback(
    (questId: string) => {
      return getQuestProgress(questId);
    },
    [],
  );

  const canAcceptMore = useMemo(() => {
    if (!questState) return { daily: true, weekly: true, monthly: true };
    const config = {
      daily: 5,
      weekly: 8,
      monthly: 2,
    } as Record<QuestPeriod, number>;
    return {
      daily: questState.daily.filter((q) => q.status === "active").length < config.daily,
      weekly: questState.weekly.filter((q) => q.status === "active").length < config.weekly,
      monthly: questState.monthly.filter((q) => q.status === "active").length < config.monthly,
    };
  }, [questState]);

  const reset = useCallback(() => {
    resetQuestState();
    refreshState();
  }, [refreshState]);

  return {
    isInitialized,
    questState,
    activeQuests,
    periodQuests,
    recordAction,
    claimReward,
    claimMilestone,
    accept,
    getProgress,
    canAcceptMore,
    refreshState,
    reset,
  };
}

export type UseQuestsReturn = ReturnType<typeof useQuests>;