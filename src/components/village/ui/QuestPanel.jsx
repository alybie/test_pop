import { useState } from "react";
import { Trophy, Star, Clock, ChevronRight, Filter, X } from "lucide-react";
import QuestCard from "./QuestCard";
import { QUEST_PERIOD_CONFIG } from "@/lib/quest-types";

const PERIOD_LABELS = {
  daily: "Quotidiennes",
  weekly: "Hebdomadaires",
  monthly: "Mensuelles",
};

const PERIOD_ICONS = {
  daily: Clock,
  weekly: Trophy,
  monthly: Star,
};

const PERIOD_CONFIG = {
  daily: { max: QUEST_PERIOD_CONFIG.daily.maxActive, color: "from-blue-400 to-blue-500" },
  weekly: { max: QUEST_PERIOD_CONFIG.weekly.maxActive, color: "from-purple-400 to-purple-500" },
  monthly: { max: QUEST_PERIOD_CONFIG.monthly.maxActive, color: "from-pink-400 to-pink-500" },
};

export default function QuestPanel({
  activeQuests,
  onClaim,
  onAccept,
  onMilestoneClaim,
  canAcceptMore,
  profileLevel,
  scrollable = true,
}) {
  const [activeTab, setActiveTab] = useState("daily");
  const [showAcceptedOnly, setShowAcceptedOnly] = useState(false);

  const tabs = ["daily", "weekly", "monthly"];

  const questsForTab = activeQuests[activeTab];
  const config = PERIOD_CONFIG[activeTab];
  const activeCount = questsForTab.filter((q) => q.status === "active").length;
  const completedCount = questsForTab.filter((q) => q.status === "completed").length;
  const claimedCount = questsForTab.filter((q) => q.status === "claimed").length;

  return (
    <div className={`flex flex-col rounded-2xl border border-white/60 bg-white/50 shadow-[0_12px_30px_-12px_rgba(120,70,40,0.4)] backdrop-blur overflow-hidden ${scrollable ? "h-full" : ""}`}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 p-4 border-b border-white/60 bg-white/30">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          {(() => { const Icon = PERIOD_ICONS[activeTab]; return <Icon className="h-5 w-5 text-[#8B5E3C]" />; })()}
          <h2 className="font-heading text-lg sm:text-xl font-bold text-[#7B4F32]">
            Quêtes {PERIOD_LABELS[activeTab]}
          </h2>
          <span className="flex items-center gap-1 rounded-full bg-gradient-to-r px-2.5 py-0.5 text-[10px] font-bold text-white">
            {activeCount}/{config.max}
          </span>
        </div>

        <div className="flex items-center gap-2 min-w-0 max-w-full">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 rounded-full bg-white/70 px-2.5 py-1.5 sm:px-3 text-[10px] sm:text-[11px] font-medium text-[#8B6A55] max-w-full">
            <Filter className="h-3.5 w-3.5 shrink-0" />
            <span className="whitespace-nowrap">{activeCount} actives</span>
            <span className="text-[#D4C4B8] shrink-0">·</span>
            <span className="whitespace-nowrap text-amber-600">{completedCount} prêtes</span>
            <span className="text-[#D4C4B8] shrink-0">·</span>
            <span className="whitespace-nowrap text-green-600">{claimedCount} récupérées</span>
          </div>
        </div>
      </div>

      <div className="flex gap-1 px-1 pb-3 sm:px-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`flex-1 min-w-0 flex flex-col sm:flex-row items-center justify-center gap-y-0.5 sm:gap-y-0 gap-x-1 rounded-xl px-0.5 py-2 sm:px-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-normal transition ${
              activeTab === tab
                ? `bg-gradient-to-r ${PERIOD_CONFIG[tab].color} text-white shadow-[0_4px_12px_-4px_rgba(120,70,40,0.4)]`
                : "text-[#B58A6A] hover:bg-white/70 hover:text-[#8B5E3C]"
            }`}
          >
            {(() => { const Icon = PERIOD_ICONS[tab]; return <Icon className="h-3 w-3 sm:h-4 sm:w-4 shrink-0" />; })()}
            <span className="flex w-full min-w-0 items-center justify-center gap-0.5">
              <span className="whitespace-nowrap text-[8px] sm:text-[8.5px]">{PERIOD_LABELS[tab].slice(0, -1)}</span>
              <span className={`shrink-0 rounded-full px-0.5 py-0.5 sm:px-1 text-[8px] sm:text-[9px] ${
                activeTab === tab ? "bg-white/30" : "bg-white/50"
              }`}>
                {activeQuests[tab].filter((q) => q.status === "completed").length}
              </span>
            </span>
          </button>
        ))}
      </div>

      <div className={`${scrollable ? "flex-1 overflow-y-auto" : ""} p-4 space-y-3`}>
        {questsForTab.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center text-[#B58A6A]">
            {(() => { const Icon = PERIOD_ICONS[activeTab]; return <Icon className="h-12 w-12 text-[#D4C4B8]" />; })()}
            <p className="mt-3 font-heading text-lg font-medium text-[#8B6A55]">
              Aucune quête {PERIOD_LABELS[activeTab].toLowerCase()}
            </p>
            <p className="mt-1 text-[12px]">
              Les nouvelles quêtes apparaîtront au prochain renouvellement.
            </p>
          </div>
        ) : (
          questsForTab.map((quest) => (
            <QuestCard
              key={quest.questId}
              quest={quest}
              period={activeTab}
              onClaim={onClaim}
              onAccept={onAccept}
              onMilestoneClaim={onMilestoneClaim}
              showMilestones={true}
            />
          ))
        )}
      </div>

      {profileLevel < 5 && (
        <div className="flex items-center gap-2 rounded-xl bg-amber-50/50 px-4 py-3 text-[11px] text-amber-700 border border-amber-200/50">
          <Star className="h-4 w-4" />
          <span>
            Les quêtes <strong>Difficiles</strong> se débloquent au niveau de profil 5
            (niveau actuel : {profileLevel}).
          </span>
        </div>
      )}
    </div>
  );
}