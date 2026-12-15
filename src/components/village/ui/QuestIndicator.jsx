import { useMemo } from "react";
import { Trophy, AlertTriangle, Star } from "lucide-react";

export default function QuestIndicator({
  activeQuests,
  onClick,
  className = "",
}) {
  const stats = useMemo(() => {
    const allQuests = [
      ...activeQuests.daily,
      ...activeQuests.weekly,
      ...activeQuests.monthly,
    ];
    return {
      total: allQuests.length,
      active: allQuests.filter((q) => q.status === "active").length,
      completed: allQuests.filter((q) => q.status === "completed").length,
      claimed: allQuests.filter((q) => q.status === "claimed").length,
      hasCompleted: allQuests.some((q) => q.status === "completed"),
    };
  }, [activeQuests]);

  if (stats.total === 0) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`pointer-events-auto flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8B5E3C] shadow-[0_12px_26px_-14px_rgba(120,70,40,0.85)] backdrop-blur transition hover:bg-white active:scale-95 ${className}`}
      aria-label={`Quêtes : ${stats.completed} prêtes à récupérer, ${stats.active} en cours`}
    >
      <div className="relative flex h-5 w-5 items-center justify-center">
        {stats.hasCompleted ? (
          <>
            <Trophy className="h-5 w-5 text-amber-500 animate-bounce" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[8px] font-bold text-white">
              {stats.completed}
            </span>
          </>
        ) : (
          <Star className="h-5 w-5 text-[#8B5E3C]" />
        )}
      </div>
      <span className="hidden sm:inline">
        {stats.hasCompleted ? ` ${stats.completed} prête${stats.completed > 1 ? "s" : ""}` : " Quêtes"}
      </span>
    </button>
  );
}