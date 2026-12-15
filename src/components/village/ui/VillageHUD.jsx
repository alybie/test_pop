import { ArrowLeft, Compass, Hand, HelpCircle, Home, LocateFixed, MousePointerClick, PawPrint, X, ZoomIn, ClipboardList } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { useState, useEffect, useMemo } from "react";
import CreatureCard from "./CreatureCard";
import PlaceCard from "./PlaceCard";
import TownHallModal from "./TownHallModal";
import QuestIndicator from "./QuestIndicator";
import QuestRewardsToast from "./QuestRewardsToast";
import BeachJoystick from "../places/beach/BeachJoystick";
import BeachDialogue from "../places/beach/BeachDialogue";
import ForestJoystick from "../places/forest/ForestJoystick";
import ForestDialogue from "../places/forest/ForestDialogue";
import CafeJoystick from "../places/cafe/CafeJoystick";
import CafeDialogue from "../places/cafe/CafeDialogue";
import MountainJoystick from "../places/mountain/MountainJoystick";
import MountainDialogue from "../places/mountain/MountainDialogue";
import { useVillage } from "../core/VillageContext";
import { PLACES } from "../places/places";
import { useQuests } from "@/hooks/useQuests";
import { levelFromProfileXp } from "@/lib/popop-engine";

const BUTTON =
  "pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/70 text-[#8B5E3C] shadow-[0_12px_26px_-14px_rgba(120,70,40,0.85)] backdrop-blur transition active:scale-95 hover:bg-white";

const BACK_BUTTON =
  "pointer-events-auto mt-2.5 flex items-center gap-1.5 self-start rounded-full border border-white/70 bg-white/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8B5E3C] shadow-[0_12px_26px_-14px_rgba(120,70,40,0.85)] backdrop-blur transition hover:bg-white active:scale-95";

function QuestModal({
  isOpen,
  onClose,
  activeQuests,
  onClaim,
  onAccept,
  onMilestoneClaim,
  canAcceptMore,
  profileLevel,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="pointer-events-auto fixed inset-0 z-20 flex items-end justify-center bg-[#5B3B2A]/35 p-3 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-[1.75rem] border border-white/70 bg-[#FFF8EC] shadow-[0_30px_80px_-30px_rgba(80,45,25,0.8)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-white/60">
          <h2 className="font-display text-xl font-bold text-[#7B4F32]">Journal des Quêtes</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-[#8B5E3C] shadow-sm backdrop-blur transition hover:bg-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-4 pb-6">
          <QuestPanel
            activeQuests={activeQuests}
            onClaim={onClaim}
            onAccept={onAccept}
            onMilestoneClaim={onMilestoneClaim}
            canAcceptMore={canAcceptMore}
            profileLevel={profileLevel}
          />
        </div>
      </div>
    </div>
  );
}

import QuestPanel from "./QuestPanel";

export default function VillageHUD() {
  const navigate = useNavigate();
  const {
    selected,
    place,
    setPlace,
    recenter,
    hintOpen,
    setHintOpen,
    townHallOpen,
    setTownHallOpen,
    location,
    goToSquare,
    userSpecies,
    registerTravelCallback,
  } = useVillage();

  const { isInitialized, activeQuests, recordAction, claimReward, claimMilestone, canAcceptMore, refreshState } = useQuests();

  const [questModalOpen, setQuestModalOpen] = useState(false);
  const [pendingReward, setPendingReward] = useState(null);

  // Register travel callback to track visit_place quests
  useEffect(() => {
    return registerTravelCallback((key) => {
      if (key !== "square") {
        recordAction("visit_place", 1);
      }
    });
  }, [registerTravelCallback, recordAction]);

  const profileLevel = useMemo(() => {
    try {
      const raw = localStorage.getItem("popop-save-v1");
      if (raw) {
        const save = JSON.parse(raw);
        if (save?.profileXp !== undefined) return levelFromProfileXp(save.profileXp);
      }
    } catch {}
    return 1;
  }, []);

  const handleClaim = (questId) => {
    const result = claimReward(questId);
    if (result.success && result.rewards) {
      const quest = Object.values(activeQuests).flat().find((q) => q.questId === questId);
      setPendingReward({
        reward: result.rewards,
        title: quest?.quest?.title,
      });
    }
    return result;
  };

  const handleMilestoneClaim = (questId, threshold) => {
    const result = claimMilestone(questId, threshold);
    if (result.success && result.rewards) {
      const quest = Object.values(activeQuests).flat().find((q) => q.questId === questId);
      setPendingReward({
        reward: result.rewards,
        title: quest?.quest?.title,
        isMilestone: true,
        milestonePercent: Math.round(threshold * 100),
      });
    }
    return result;
  };

  useEffect(() => {
    if (pendingReward) {
      const timer = setTimeout(() => {
        setPendingReward(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [pendingReward]);

  const visited = location === "square" ? null : PLACES[location];

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <header className="absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-6">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => navigate({ to: "/" })}
            aria-label="Retour au menu principal"
            className={BUTTON}
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex flex-col">
            <h1
              className="font-display text-[2.1rem] leading-none tracking-tight text-primary drop-shadow-[0_3px_0_var(--card)] sm:text-4xl"
            >
              Pop&apos;op
            </h1>
            <p className="mt-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#7B4F32]/85">
              <PawPrint className="h-3 w-3" />
              {visited ? visited.name : "Place Centrale"}
            </p>

            {visited && (
              <button
                type="button"
                onClick={goToSquare}
                className={BACK_BUTTON}
              >
                <Home className="h-3.5 w-3.5" />
                Place centrale
              </button>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          <QuestIndicator
            activeQuests={activeQuests}
            onClick={() => setQuestModalOpen(true)}
            className="hidden sm:flex"
          />
          <button type="button" onClick={recenter} aria-label="Recentrer sur l'Hôtel de Ville" className={BUTTON}>
            <LocateFixed className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setHintOpen(!hintOpen)}
            aria-label="Aide et commandes"
            className={BUTTON}
          >
            <HelpCircle className="h-5 w-5" />
          </button>
        </div>
      </header>

      {hintOpen && (
        <div className="pointer-events-auto absolute bottom-24 left-1/2 w-[min(92%,22rem)] -translate-x-1/2 rounded-[1.5rem] border border-white/70 bg-[#FFF8EC]/95 p-4 shadow-[0_24px_50px_-24px_rgba(120,70,40,0.7)] backdrop-blur">
          <div className="flex items-center justify-between">
            <p className="font-heading text-sm font-extrabold text-[#7B4F32]">Comment explorer</p>
            <button
              type="button"
              onClick={() => setHintOpen(false)}
              aria-label="Fermer l'aide"
              className="flex h-7 w-7 items-center justify-center rounded-full text-[#B58A6A] hover:bg-[#F6E7D2]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <ul className="mt-2.5 space-y-2 text-[13px] leading-snug text-[#8B6A55]">
            <li className="flex items-start gap-2">
              <Hand className="mt-0.5 h-4 w-4 shrink-0 text-[#E68C5E]" />
              Glisse ton doigt pour te promener sur la place.
            </li>
            <li className="flex items-start gap-2">
              <ZoomIn className="mt-0.5 h-4 w-4 shrink-0 text-[#E68C5E]" />
              Pince avec deux doigts pour zoomer.
            </li>
            <li className="flex items-start gap-2">
              <MousePointerClick className="mt-0.5 h-4 w-4 shrink-0 text-[#E68C5E]" />
              Touche un Pop&apos;op pour lui dire bonjour.
            </li>
            {!visited && (
              <li className="flex items-start gap-2">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#E68C5E]" />
                Touche un chemin ou un bâtiment pour visiter un lieu.
              </li>
            )}
          </ul>
        </div>
      )}

      {!selected && !place && (
        <div className="absolute inset-x-0 bottom-4 flex justify-center px-4">
          <p className="rounded-full border border-white/60 bg-white/60 px-4 py-2 text-[11px] font-semibold text-[#7B4F32]/85 shadow-sm backdrop-blur">
            Glisse pour explorer · Pince pour zoomer
          </p>
        </div>
      )}

      {!selected && !place && (
        <div className="absolute bottom-4 right-4 hidden h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white/50 text-[#8B5E3C]/80 backdrop-blur sm:flex">
          <Compass className="h-5 w-5" />
        </div>
      )}

      {selected && <CreatureCard creature={selected} />}
      {place && <PlaceCard place={place} onClose={() => setPlace(null)} />}
      {townHallOpen && <TownHallModal />}
      {questModalOpen && (
        <QuestModal
          isOpen={questModalOpen}
          onClose={() => setQuestModalOpen(false)}
          activeQuests={activeQuests}
          onClaim={handleClaim}
          onAccept={acceptQuest}
          onMilestoneClaim={handleMilestoneClaim}
          canAcceptMore={canAcceptMore}
          profileLevel={profileLevel}
        />
      )}
      {pendingReward && (
        <QuestRewardsToast
          reward={pendingReward.reward}
          onClose={() => setPendingReward(null)}
          questTitle={pendingReward.title}
          isMilestone={pendingReward.isMilestone}
          milestonePercent={pendingReward.milestonePercent}
        />
      )}
      {location === "plage" && <BeachJoystick />}
      {location === "plage" && <BeachDialogue />}
      {location === "foret" && <ForestJoystick />}
      {location === "foret" && <ForestDialogue />}
      {location === "cafe" && <CafeJoystick />}
      {location === "cafe" && <CafeDialogue />}
      {location === "montagne" && <MountainJoystick />}
      {location === "montagne" && <MountainDialogue />}
    </div>
  );
}

function acceptQuest(questId, period) {
  // This will be implemented when we have the accept quest functionality
  console.log("Accept quest:", questId, period);
}