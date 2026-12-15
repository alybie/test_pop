import { Clock, Trophy, Star, Coins, Gem, AlertTriangle, CheckCircle, Lock } from "lucide-react";
import { useState } from "react";
import { QUEST_REWARDS_CONFIG } from "@/lib/quest-types";

const PERIOD_LABELS = {
  daily: "Quotidienne",
  weekly: "Hebdomadaire",
  monthly: "Mensuelle",
};

const PERIOD_ICONS = {
  daily: Clock,
  weekly: Trophy,
  monthly: Star,
};

const DIFFICULTY_COLORS = {
  easy: "bg-green-500/20 text-green-400 border-green-500/30",
  medium: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  hard: "bg-red-500/20 text-red-400 border-red-500/30",
};

const DIFFICULTY_LABELS = {
  easy: "Facile",
  medium: "Moyen",
  hard: "Difficile",
};

function formatNumber(n) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(".0", "") + "k";
  return String(n);
}

function getProgressPercent(quest) {
  const objectives = quest.quest.objectives;
  if (objectives.length === 0) return 100;
  let total = 0;
  for (const obj of objectives) {
    const current = quest.progress[obj.type] ?? 0;
    total += Math.min(current / obj.target, 1);
  }
  return Math.round((total / objectives.length) * 100);
}

function getCompletedObjectivesCount(quest) {
  return quest.quest.objectives.filter(
    (obj) => (quest.progress[obj.type] ?? 0) >= obj.target,
  ).length;
}

function PeriodIcon({ period, className }) {
  const Icon = PERIOD_ICONS[period];
  return <Icon className={className} />;
}

export default function QuestCard({
  quest,
  period,
  onClaim,
  onAccept,
  onMilestoneClaim,
  showMilestones = true,
}) {
  const [expanded, setExpanded] = useState(false);
  const progress = getProgressPercent(quest);
  const completedCount = getCompletedObjectivesCount(quest);
  const totalObjectives = quest.quest.objectives.length;
  const isCompleted = quest.status === "completed";
  const isClaimed = quest.status === "claimed";
  const isActive = quest.status === "active";

  const rewards = QUEST_REWARDS_CONFIG[period][quest.quest.difficulty];

  return (
    <div className="group relative rounded-xl border border-white/60 bg-white/50 p-4 shadow-[0_8px_20px_-8px_rgba(120,70,40,0.35)] backdrop-blur transition hover:border-white/80 hover:bg-white/60">
      <div className="flex items-start gap-3">
        <div
          className={`flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full border-2 ${
            isClaimed
              ? "bg-green-100 border-green-300"
              : isCompleted
                ? "bg-amber-100 border-amber-300"
                : "bg-white/70 border-white/80"
          }`}
        >
          {isClaimed ? (
            <CheckCircle className="h-6 w-6 text-green-500" />
          ) : isCompleted ? (
            <Trophy className="h-6 w-6 text-amber-500" />
          ) : (
            <PeriodIcon period={period} className="h-6 w-6 text-[#8B5E3C]" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-heading text-base font-bold text-[#7B4F32] truncate">
              {quest.quest.title}
            </h3>
            <div className="flex items-center gap-1.5">
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${DIFFICULTY_COLORS[quest.quest.difficulty]}`}>
                {DIFFICULTY_LABELS[quest.quest.difficulty]}
              </span>
              {quest.quest.minProfileLevel && quest.quest.minProfileLevel > 1 && (
                <span className="flex items-center gap-1 text-[10px] font-bold text-[#B58A6A] px-2 py-0.5 rounded-full bg-white/70 border border-white/80">
                  <Lock className="h-3 w-3" />
                  Niv. {quest.quest.minProfileLevel}+
                </span>
              )}
            </div>
          </div>

          <p className="mt-1 text-[12px] text-[#8B6A55] line-clamp-2">{quest.quest.description}</p>

          <div className="mt-2.5 flex items-center gap-3">
            <div className="flex-1 h-2 rounded-full bg-white/70 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  isCompleted || isClaimed
                    ? "bg-gradient-to-r from-amber-400 to-amber-500"
                    : "bg-gradient-to-r from-[#E68C5E] to-[#D47A4A]"
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[11px] font-bold text-[#7B4F32] w-10 text-right">
              {progress}%
            </span>
          </div>

          <div className="mt-2 flex items-center justify-between text-[11px]">
            <span className="text-[#B58A6A]">
              {completedCount}/{totalObjectives} objectifs
            </span>
            <span className="flex items-center gap-1 text-[#B58A6A]">
              <PeriodIcon period={period} className="h-3 w-3" />
              {PERIOD_LABELS[period]}
            </span>
          </div>

          {expanded && (
            <div className="mt-3 space-y-2 pt-2 border-t border-white/60 animate-in fade-in slide-in-from-top-2">
              {quest.quest.objectives.map((obj, idx) => {
                const current = quest.progress[obj.type] ?? 0;
                const objProgress = Math.min(current / obj.target, 1);
                return (
                  <div key={idx} className="flex items-center gap-2 text-[11px]">
                    <div className="flex-1 h-1.5 rounded-full bg-white/70 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          objProgress >= 1
                            ? "bg-green-400"
                            : "bg-[#E68C5E]"
                        }`}
                        style={{ width: `${objProgress * 100}%` }}
                      />
                    </div>
                    <span className="text-[#8B6A55] truncate w-32 capitalize">
                      {obj.type.replace(/_/g, " ")}: {current}/{obj.target}
                    </span>
                    {objProgress >= 1 && (
                      <CheckCircle className="h-3 w-3 text-green-500 shrink-0" />
                    )}
                  </div>
                );
              })}

              {showMilestones && !isClaimed && (
                <div className="mt-2 space-y-1.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#B58A6A]">
                    Jalons de progression
                  </p>
                  {[0.25, 0.5, 0.75, 1.0].map((threshold) => {
                    const reached = progress >= threshold * 100;
                    const milestoneKey = `milestone_${threshold}`;
                    const alreadyClaimed = (quest)[milestoneKey];
                    const milestoneRewards = {
                      profileXp: Math.round(rewards.profileXp * threshold),
                      coins: Math.round(rewards.coins * threshold),
                      diamonds: Math.round(rewards.diamonds * threshold),
                    };

                    return (
                      <button
                        key={threshold}
                        type="button"
                        onClick={() => onMilestoneClaim(quest.questId, threshold)}
                        disabled={!reached || alreadyClaimed || isClaimed}
                        className={`flex w-full items-center justify-between gap-2 px-2 py-1.5 rounded-lg text-[10px] transition ${
                          alreadyClaimed
                            ? "bg-green-100 text-green-600 cursor-default"
                            : reached
                              ? "bg-amber-100 text-amber-700 hover:bg-amber-200"
                              : "bg-white/50 text-[#B58A6A] cursor-not-allowed opacity-50"
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          {alreadyClaimed ? (
                            <CheckCircle className="h-3 w-3 text-green-500" />
                          ) : reached ? (
                            <Star className="h-3 w-3 text-amber-500" />
                          ) : (
                            <Star className="h-3 w-3 text-[#D4C4B8]" />
                          )}
                          <span className="font-medium">
                            {Math.round(threshold * 100)}%
                          </span>
                        </span>
                        <span className="flex items-center gap-1.5 text-[9px]">
                          {milestoneRewards.profileXp > 0 && (
                            <span className="flex items-center gap-0.5 text-[#7B4F32]">
                              <Star className="h-2.5 w-2.5" />
                              {formatNumber(milestoneRewards.profileXp)} XP
                            </span>
                          )}
                          {milestoneRewards.coins > 0 && (
                            <span className="flex items-center gap-0.5 text-amber-600">
                              <Coins className="h-2.5 w-2.5" />
                              {formatNumber(milestoneRewards.coins)}
                            </span>
                          )}
                          {milestoneRewards.diamonds > 0 && (
                            <span className="flex items-center gap-0.5 text-cyan-500">
                              <Gem className="h-2.5 w-2.5" />
                              {milestoneRewards.diamonds}
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                {isActive && !isCompleted && (
                  <button
                    type="button"
                    onClick={() => setExpanded(false)}
                    className="text-[11px] font-bold text-[#B58A6A] hover:text-[#8B5E3C]"
                  >
                    Fermer
                  </button>
                )}
                {isCompleted && !isClaimed && (
                  <button
                    type="button"
                    onClick={() => onClaim(quest.questId)}
                    className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-3 py-1.5 text-[11px] font-bold text-white shadow-[0_4px_12px_-4px_rgba(230,140,94,0.6)] hover:from-amber-500 hover:to-amber-600 active:scale-[0.98] transition"
                  >
                    <Trophy className="h-3.5 w-3.5" />
                    Récupérer
                  </button>
                )}
                {isClaimed && (
                  <span className="flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1.5 text-[11px] font-bold text-green-600">
                    <CheckCircle className="h-3.5 w-3.5" />
                    Récupéré
                  </span>
                )}
              </div>
            </div>
          )}

          {!expanded && (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="mt-2 w-full text-left text-[11px] font-medium text-[#E68C5E] hover:text-[#D47A4A] transition"
            >
              Voir détails →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}