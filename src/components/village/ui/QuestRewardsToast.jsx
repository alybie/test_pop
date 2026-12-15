import { useEffect, useState } from "react";
import { Trophy, Star, Coins, Gem, CheckCircle, X } from "lucide-react";
import { createPortal } from "react-dom";

function formatNumber(n) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(".0", "") + "k";
  return String(n);
}

function QuestRewardsToastContent({
  reward,
  onClose,
  questTitle,
  isMilestone,
  milestonePercent,
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300);
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!reward || !visible) return null;

  const content = (
    <div
      className={`fixed bottom-6 right-6 z-50 w-[min(92%,28rem)] rounded-2xl border border-white/70 bg-white/95 p-5 shadow-[0_24px_50px_-24px_rgba(120,70,40,0.7)] backdrop-blur animate-in ${
        visible ? "slide-in-from-bottom-4 fade-in" : "slide-out-to-bottom-4 fade-out"
      }`}
      role="alert"
      aria-live="polite"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-amber-500 shadow-[0_4px_12px_-4px_rgba(230,140,94,0.6)]">
              {isMilestone ? (
                <Star className="h-5 w-5 text-white" />
              ) : (
                <Trophy className="h-5 w-5 text-white" />
              )}
            </div>
            <div>
              <p className="font-heading text-lg font-bold text-[#7B4F32]">
                {isMilestone
                  ? `Jalon ${milestonePercent}% atteint !`
                  : "Quête accomplie !"}
              </p>
              {questTitle && (
                <p className="text-[12px] text-[#B58A6A] truncate max-w-[20rem]">
                  {questTitle}
                </p>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {reward.profileXp > 0 && (
              <span className="flex items-center gap-1.5 rounded-full bg-[#FFF3E0] px-3 py-1.5 text-[12px] font-bold text-[#7B4F32] shadow-sm">
                <Star className="h-4 w-4" />
                +{formatNumber(reward.profileXp)} XP
              </span>
            )}
            {reward.coins > 0 && (
              <span className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-[12px] font-bold text-amber-700 shadow-sm">
                <Coins className="h-4 w-4" />
                +{formatNumber(reward.coins)} pièces
              </span>
            )}
            {reward.diamonds > 0 && (
              <span className="flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1.5 text-[12px] font-bold text-cyan-700 shadow-sm">
                <Gem className="h-4 w-4" />
                +{reward.diamonds}
              </span>
            )}
          </div>

          {reward.bonusItems && reward.bonusItems.length > 0 && (
            <div className="mt-3 flex items-center gap-2 text-[11px] text-[#8B6A55]">
              <span className="font-medium">Bonus :</span>
              <span className="flex items-center gap-1.5 flex-wrap">
                {reward.bonusItems.map((item, idx) => (
                  <span
                    key={idx}
                    className="flex items-center gap-1 rounded-full bg-white/80 px-2 py-0.5 text-[#7B4F32] shadow-sm"
                  >
                    <span className="text-[14px]">🍓</span>
                    {item}
                  </span>
                ))}
              </span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="flex-shrink-0 flex h-8 w-8 items-center justify-center rounded-full text-[#B58A6A] hover:bg-[#F6E7D2] transition"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  if (typeof window === "undefined") return null;
  return createPortal(content, document.body);
}

export default function QuestRewardsToast({ reward, onClose, questTitle, isMilestone, milestonePercent }) {
  return <QuestRewardsToastContent reward={reward} onClose={onClose} questTitle={questTitle} isMilestone={isMilestone} milestonePercent={milestonePercent} />;
}