import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Heart,
  Utensils,
  Droplets,
  Gamepad2,
  Moon,
  Home,
  Map,
  Store,
  Joystick,
  User,
  Lock,
  Pill,
  IdCard,
  Smile,
  Zap,
  Star,
  Coins,
  X,
  Settings,
  ClipboardList,
} from "lucide-react";
import MiniGameHeader from "./MiniGameHeader";
import MiniGameBackButton from "./MiniGameBackButton";
import { Egg } from "./Egg";
import chambre from "@/assets/chambre.jpg";
import accueil from "@/assets/accueil_pop.png";
import remede from "@/assets/remede.svg";

// Variantes pour le bain
import felinBath from "@/assets/bath/felin_bath.png";
import robotBath from "@/assets/bath/robot_bath.png";
import dragonBath from "@/assets/bath/dragon_bath.png";
import fantomeBath from "@/assets/bath/fantome_bath.png";

// Variantes pour le sommeil
import felinSleep from "@/assets/sleep/felin_sleep.png";
import robotSleep from "@/assets/sleep/robot_sleep.png";
import dragonSleep from "@/assets/sleep/dragon_sleep.png";
import fantomeSleep from "@/assets/sleep/fantome_sleep.png";

import {
  POPOP_CONFIG,
  type ActionKey,
  type Species,
  type FoodKey,
} from "@/lib/popop-config";
import {
  applyAction,
  applyElapsed,
  startSleep,
  wakeSleep,
  buyFood,
  buyRemedy,
  claimFreeCookie,
  finishMiniGame,
  finishShopTutorial,
  levelFromXp,
  levelFromProfileXp,
  moodOf,
  newSave,
  useRemedy as giveRemedy,
  useFood,
  type PopopSave,
} from "@/lib/popop-engine";
import { speciesSound, uiSound } from "@/lib/popop-sound";
import { useQuests } from "@/hooks/useQuests";
import QuestPanel from "@/components/village/ui/QuestPanel";
import QuestRewardsToast from "@/components/village/ui/QuestRewardsToast";
import { LoadingScreen } from "./LoadingScreen";
import { Nest } from "./Nest";
import Snake from "./Snake";
import { SPECIES, SPECIES_ORDER } from "./species";

const SAVE_KEY = "popop-save-v1";
const ONB_KEY = "popop-onboarding-v1";
type Phase = "launch" | "compte" | "refuge" | "eclosion" | "nom" | "jeu";
interface Onboarding {
  phase: Phase;
  birthYear?: number;
  species?: Species;
}

function load<T>(k: string): T | null {
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as T) : null;
  } catch {
    return null;
  }
}
const store = (k: string, v: unknown) =>
  localStorage.setItem(k, JSON.stringify(v));

export function Game() {
  const [ready, setReady] = useState(false);
  const [onb, setOnb] = useState<Onboarding>({ phase: "launch" });
  const [save, setSave] = useState<PopopSave | null>(null);
  const [greeting, setGreeting] = useState<string | null>(null);

  useEffect(() => {
    const s = load<PopopSave>(SAVE_KEY);
    if (s) {
      const away = Date.now() - s.lastUpdate;
      const next = applyElapsed(s, Date.now(), true);
      setSave(next);
      store(SAVE_KEY, next);
      if (away > 5 * 60_000)
        setGreeting(
          next.health === "malade"
            ? "Tu es là... J'ai besoin que tu me soignes..."
            : next.health === "endormi"
              ? "Il t'a attendu ! Il se réveille tout doucement…"
              : "Tu es revenu ! Je suis content de te revoir !",
        );
      setOnb({ phase: "jeu" });
    } else {
      const o = load<Onboarding>(ONB_KEY);
      if (o && o.phase !== "launch") setOnb(o);
    }
    setReady(true);
  }, []);

  const goOnb = (o: Onboarding) => {
    setOnb(o);
    store(ONB_KEY, o);
  };

  if (!ready)
    return (
      <LoadingScreen message="Chargement…" />
    );

  return (
    <Shell>
      {onb.phase === "launch" && (
        <Launch
          onPlay={() => {
            uiSound();
            goOnb({ phase: "compte" });
          }}
        />
      )}
      {onb.phase === "compte" && (
        <Compte onDone={(birthYear) => goOnb({ phase: "refuge", birthYear })} />
      )}
      {onb.phase === "refuge" && (
        <Refuge
          onChoose={(species) => goOnb({ ...onb, phase: "eclosion", species })}
        />
      )}
      {onb.phase === "eclosion" && onb.species && (
        <Eclosion
          species={onb.species}
          onDone={() => goOnb({ ...onb, phase: "nom" })}
        />
      )}
      {onb.phase === "nom" && onb.species && (
        <Nommer
          species={onb.species}
          onDone={(name) => {
            const s = newSave({
              birthYear: onb.birthYear ?? 0,
              species: onb.species!,
              name,
              now: Date.now(),
            });
            store(SAVE_KEY, s);
            localStorage.removeItem(ONB_KEY);
            setSave(s);
            setOnb({ phase: "jeu" });
          }}
        />
      )}
      {onb.phase === "jeu" && save && (
        <MainScreen
          save={save}
          setSave={setSave}
          greeting={greeting}
          clearGreeting={() => setGreeting(null)}
          onReset={() => {
            localStorage.removeItem(SAVE_KEY);
            localStorage.removeItem(ONB_KEY);
            setSave(null);
            setOnb({ phase: "launch" });
          }}
        />
      )}
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh justify-center bg-muted">
      <div className="relative flex h-dvh w-full max-w-[460px] flex-col overflow-hidden bg-background shadow-2xl">
        {children}
      </div>
    </div>
  );
}

function Logo({ className = "" }: { className?: string }) {
  return (
    <h1
      className={`font-display font-extrabold leading-none text-primary drop-shadow-[0_3px_0_var(--card)] ${className}`}
    >
      Pop'Op
    </h1>
  );
}

function Btn({
  children,
  onClick,
  disabled,
  variant = "primary",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "soft";
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`rounded-full px-8 py-3 font-display text-xl font-bold shadow-soft transition active:translate-y-1 disabled:opacity-50 ${variant === "primary" ? "bg-primary text-primary-foreground" : "bg-card text-foreground"} ${className}`}
    >
      {children}
    </button>
  );
}

/* M0.2 — écran de lancement */

/* M0.2 — écran de lancement */
function Launch({ onPlay }: { onPlay: () => void }) {
  return (
    <div className="relative flex flex-1 flex-col items-center justify-end gap-6 pb-16">
      <img
        src={accueil}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="relative mx-6 mb-[clamp(2rem,35vh,25rem)] rounded-3xl bg-card/65 px-4 py-3 text-center backdrop-blur-sm">
        <p className="text-foreground">
          Un petit compagnon t'attend dans son œuf.
        </p>
        <p> Prends-en soin, et vivez de doux moments ensemble.</p>
      </div>

      <Btn onClick={onPlay} className="relative px-14 text-2xl">
        Jouer
      </Btn>
    </div>
  );
}

/* M0.2 — connexion / invité + année de naissance */
function Compte({ onDone }: { onDone: (birthYear: number) => void }) {
  const [year, setYear] = useState("");
  const now = new Date().getFullYear();
  const y = Number(year);
  const valid = /^\d{4}$/.test(year) && y >= now - 110 && y <= now;
  return (
    <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-6">
      <Logo className="text-center text-5xl" />
      <section className="rounded-3xl bg-card p-5 shadow-soft">
        <h2 className="font-display text-xl font-bold">
          Comment veux-tu jouer ?
        </h2>
        <div className="mt-3 space-y-3">
          <div className="rounded-2xl border-2 border-dashed border-border p-4 opacity-60">
            <p className="flex items-center gap-2 font-bold">
              <Lock className="h-4 w-4" /> Connexion par e-mail
            </p>
            <p className="text-sm text-muted-foreground">
              Profil et sauvegarde synchronisée — bientôt disponible.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-primary bg-muted p-4">
            <p className="font-bold">Mode invité</p>
            <p className="text-sm text-muted-foreground">
              Ta partie est sauvegardée uniquement sur cet appareil. Si tu
              effaces les données du navigateur ou changes d'appareil, elle sera
              perdue.
            </p>
          </div>
        </div>
      </section>
      <section className="rounded-3xl bg-card p-5 shadow-soft">
        <label htmlFor="annee" className="font-display text-xl font-bold">
          Ton année de naissance
        </label>
        <input
          id="annee"
          inputMode="numeric"
          maxLength={4}
          placeholder="ex. 2008"
          value={year}
          onChange={(e) => setYear(e.target.value.replace(/\D/g, ""))}
          className="mt-3 w-full rounded-2xl border-2 border-input bg-background px-4 py-3 text-center font-display text-2xl outline-hidden focus:border-primary"
        />
        <p className="mt-2 text-xs text-muted-foreground">
          Elle sert uniquement à des statistiques globales sur la communauté et
          à adapter les achats. Rien d'autre n'est demandé.
        </p>
      </section>
      <Btn
        disabled={!valid}
        onClick={() => {
          uiSound();
          onDone(y);
        }}
        className="mx-auto"
      >
        Continuer en invité
      </Btn>
    </div>
  );
}

/* M0.2/M0.3 — refuge et choix de l'œuf */
function Refuge({ onChoose }: { onChoose: (s: Species) => void }) {
  const [sel, setSel] = useState<Species | null>(null);
  const [confirm, setConfirm] = useState(false);
  return (
    <div className="relative flex flex-1 flex-col">
      <img
        src={chambre}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="relative flex flex-1 flex-col p-5">
        <div className="rounded-3xl bg-card/90 p-4 text-center shadow-soft">
          <h2 className="font-display text-2xl font-bold">
            Le refuge des œufs
          </h2>
          <p className="text-sm text-muted-foreground">
            Touche un œuf pour l'observer. Chaque espèce est aussi adorable —
            aucune n'a d'avantage.
          </p>
        </div>
        <div className="mt-auto grid grid-cols-2 gap-4">
          {SPECIES_ORDER.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                uiSound();
                setSel(s);
              }}
              aria-label={`Œuf ${SPECIES[s].label}`}
              aria-pressed={sel === s}
              className={`flex flex-col items-center rounded-3xl bg-card/80 p-3 transition ${sel === s ? "ring-4 ring-primary -translate-y-1" : ""}`}
            >
              <Egg
                species={s}
                className={`h-28 ${sel === s ? "anim-wobble" : "anim-nest"}`}
              />
              <div className="-mt-5 h-10 w-32">
                <Nest species={s} className="h-full w-full" />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {SPECIES[s].hint}
              </p>
            </button>
          ))}
        </div>
        <div className="mt-4 flex h-16 justify-center">
          {sel && <Btn onClick={() => setConfirm(true)}>Choisir</Btn>}
        </div>
      </div>
      {confirm && sel && (
        <Modal onClose={() => setConfirm(false)}>
          <Egg species={sel} className="mx-auto h-28" />
          <p className="mt-3 text-center font-bold">
            Ce choix est définitif. Tu veux accueillir cet œuf ?
          </p>
          <div className="mt-4 flex justify-center gap-3">
            <Btn variant="soft" onClick={() => setConfirm(false)}>
              Changer
            </Btn>
            <Btn onClick={() => onChoose(sel)}>Confirmer</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* M0.3 — éclosion en 3 touches */
function Eclosion({
  species,
  onDone,
}: {
  species: Species;
  onDone: () => void;
}) {
  const [taps, setTaps] = useState(0);
  const [k, setK] = useState(0);
  const hatched = taps >= 3;
  return (
    <div className="relative flex flex-1 flex-col items-center justify-center gap-6 p-6">
      <img
        src={chambre}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="relative rounded-3xl bg-card/90 px-5 py-3 text-center font-bold shadow-soft">
        {hatched
          ? "« Bonjour ! Heureux de te rencontrer ! »"
          : "Tapote l'œuf doucement…"}
      </div>
      {!hatched ? (
        <button
          key={k}
          type="button"
          aria-label="Tapoter l'œuf"
          className="relative anim-wobble"
          onClick={() => {
            speciesSound(species);
            setTaps(taps + 1);
            setK(k + 1);
          }}
        >
          <Egg species={species} cracks={taps} className="h-64" />
        </button>
      ) : (
        <img
          src={SPECIES[species].img}
          alt={SPECIES[species].label}
          className="relative h-64 object-contain anim-appear"
        />
      )}
      {hatched && (
        <Btn className="relative" onClick={onDone}>
          Continuer
        </Btn>
      )}
    </div>
  );
}

/* M0.4 — nom */
function Nommer({
  species,
  onDone,
}: {
  species: Species;
  onDone: (n: string) => void;
}) {
  const [name, setName] = useState("");
  const ok = name.trim().length >= 1;
  return (
    <div className="relative flex flex-1 flex-col items-center justify-center gap-5 p-6">
      <img
        src={chambre}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="relative rounded-3xl bg-card/90 px-5 py-3 font-bold shadow-soft">
        « Comment veux-tu m'appeler ? »
      </div>
      <img
        src={SPECIES[species].img}
        alt=""
        className={`relative h-52 object-contain ${SPECIES[species].idle}`}
      />
      <input
        aria-label="Nom du compagnon"
        maxLength={14}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Son nom"
        className="relative w-64 rounded-2xl border-2 border-input bg-card px-4 py-3 text-center font-display text-2xl outline-hidden focus:border-primary"
      />
      <p className="relative rounded-xl bg-card/80 px-3 text-xs text-muted-foreground">
        Le nom est définitif.
      </p>
      <Btn
        className="relative"
        disabled={!ok}
        onClick={() => {
          speciesSound(species);
          onDone(name.trim());
        }}
      >
        Valider
      </Btn>
    </div>
  );
}

function Modal({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div
      className="absolute inset-0 z-40 flex items-center justify-center bg-night p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        className="relative w-full rounded-3xl bg-card p-6 shadow-soft anim-appear"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Fermer"
          onClick={onClose}
          className="absolute right-3 top-3 rounded-full p-1 text-muted-foreground"
        >
          <X className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>
  );
}

const FOOD_ITEMS: { key: FoodKey; emoji: string }[] = [
  { key: "fraise", emoji: "🍓" },
  { key: "pomme", emoji: "🍎" },
  { key: "cookie", emoji: "🍪" },
  { key: "gateau", emoji: "🍰" },
];
// Images utilisées pendant les actions
const BATH_IMAGES: Record<Species, string> = {
  felin: felinBath,
  robot: robotBath,
  dragon: dragonBath,
  fantome: fantomeBath,
};

const SLEEP_IMAGES: Record<Species, string> = {
  felin: felinSleep,
  robot: robotSleep,
  dragon: dragonSleep,
  fantome: fantomeSleep,
};

const ACTIONS: { key: ActionKey; label: string; icon: typeof Heart }[] = [
  { key: "nourrir", label: "Nourrir", icon: Utensils },
  { key: "laver", label: "Laver", icon: Droplets },
  { key: "jouer", label: "Jouer", icon: Gamepad2 },
  { key: "caresser", label: "Caresser", icon: Heart },
  { key: "dormir", label: "Dormir", icon: Moon },
];
const TUTO_TEXT: Record<string, string> = {
  caresser: "Caresse-moi ! Touche « Caresser ».",
  nourrir: "J'ai un petit creux… Touche « Nourrir ».",
  laver: "Un petit bain ? Touche « Laver ».",
  jouer: "On joue ensemble ? Touche « Jouer ».",
  boutique: "Découvre ma boutique ! Touche « Boutique ».",
};
type Tab = "accueil" | "jeux" | "profil" | "amis";

/* M0.5 — écran principal */
function MainScreen({
  save,

  setSave,
  greeting,
  clearGreeting,
  onReset,
}: {
  save: PopopSave;
  setSave: (s: PopopSave) => void;
  greeting: string | null;
  clearGreeting: () => void;
  onReset: () => void;
}) {
  const [anim, setAnim] = useState<string | null>(null);
  const [fx, setFx] = useState<{
    id: number;
    kind: ActionKey;
    food?: string;
  } | null>(null);
  const sleeping = save.sleepingSince !== null;
  const [bathing, setBathing] = useState(false);
  const [tab, setTab] = useState<Tab>("accueil");
  const [sheet, setSheet] = useState(false);
  const [foodPanel, setFoodPanel] = useState(false);
  const [shopPanel, setShopPanel] = useState(false);
  const [shopWelcomeVisible, setShopWelcomeVisible] = useState(false);
  const [locked, setLocked] = useState<string | null>(null);
  const [discoveryStep, setDiscoveryStep] = useState<"village" | "amis" | null>(
    null,
  );
  const [questModalOpen, setQuestModalOpen] = useState(false);
  const saveRef = useRef(save);
  saveRef.current = save;

  const navigate = useNavigate();

  // Calculate profileLevel early so it can be used by useQuests
  const profileLevel = levelFromProfileXp(save.profileXp);

  // Quest system integration
  const { recordAction, activeQuests, claimReward, claimMilestone, canAcceptMore } = useQuests(profileLevel, []);
  const [pendingQuestReward, setPendingQuestReward] = useState<{ reward: any; title?: string; isMilestone?: boolean; milestonePercent?: number } | null>(null);
  const hasClaimableQuest = [...activeQuests.daily, ...activeQuests.weekly, ...activeQuests.monthly].some((q) => q.status === "completed");

  const commit = useCallback(
    (s: PopopSave) => {
      saveRef.current = s;
      setSave(s);
      store(SAVE_KEY, s);
    },
    [setSave],
  );

  useEffect(() => {
    const id = setInterval(
      () => commit(applyElapsed(saveRef.current, Date.now(), false)),
      5000,
    );
    const vis = () => {
      if (document.visibilityState === "hidden")
        commit(applyElapsed(saveRef.current, Date.now(), false));
      else commit(applyElapsed(saveRef.current, Date.now(), true));
    };
    document.addEventListener("visibilitychange", vis);
    window.addEventListener("pagehide", vis);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", vis);
      window.removeEventListener("pagehide", vis);
    };
  }, [commit]);

  const mood = moodOf(save);
  const sp = SPECIES[save.species];
  const creatureImage = sleeping
    ? SLEEP_IMAGES[save.species]
    : bathing
      ? BATH_IMAGES[save.species]
      : sp.img;
  const level = levelFromXp(save.xp);
  
  // Record login quest action on mount (once per session)
  useEffect(() => {
    recordAction("login", 1);
  }, []);

  useEffect(() => {
    if (profileLevel < 5 || save.tutorial !== "fini") return;

    if (!save.villageTutorialDone) {
      setDiscoveryStep("village");
    } else if (!save.friendsTutorialDone) {
      setDiscoveryStep("amis");
    } else {
      setDiscoveryStep(null);
    }
  }, [
    profileLevel,
    save.tutorial,
    save.villageTutorialDone,
    save.friendsTutorialDone,
  ]);
  const profileXpInLevel = save.profileXp % POPOP_CONFIG.profileXpPerLevel;

  const act = (key: ActionKey) => {
    if (key === "dormir" && sleeping) {
      commit(wakeSleep(saveRef.current, Date.now()));
      return;
    }

    if (sleeping) return;
    if (save.tutorial !== "fini" && save.tutorial !== key) return;

    if (key === "nourrir") {
      setFoodPanel(true);
      return;
    }

    clearGreeting();

    const run = () => {
      const next = applyAction(saveRef.current, key);
      commit(next);
      // Record quest progress
      if (key === "caresser") recordAction("pet", 1);
      else if (key === "laver") recordAction("wash", 1);
      else if (key === "jouer") recordAction("play", 1);
      else if (key === "dormir") recordAction("sleep", 1);
    };

    speciesSound(save.species, mood !== "malade");
    setFx({ id: Date.now(), kind: key });

    // Le sommeil est maintenant enregistré dans la sauvegarde
    if (key === "dormir") {
      commit(startSleep(saveRef.current, Date.now()));
      return;
    }

    if (key === "laver") {
      setBathing(true);
      setTimeout(() => setBathing(false), 1600);
    }

    const playAnims = ["anim-jump", "anim-spin", "anim-dance"];

    if (key !== "laver") {
      setAnim(
        key === "jouer"
          ? playAnims[Math.floor(Math.random() * 3)]!
          : key === "caresser" && mood === "joyeux"
            ? "anim-jump"
            : "anim-eat",
      );
    }

    setTimeout(() => setAnim(null), 1600);
    run();
  };

  const feed = (food: FoodKey) => {
    if (sleeping) return;

    const current = saveRef.current;
    const next = useFood(current, food);

    // Si le stock n'a pas diminué, aucun aliment n'a été consommé.
    if (next.inventory[food] === current.inventory[food]) return;

    clearGreeting();
    commit(next);

    // Record quest progress for feeding
    recordAction("feed", 1);
    // Record specific food type
    if (food === "fraise") recordAction("give_fraise", 1);
    else if (food === "cookie") recordAction("give_cookie", 1);
    else if (food === "pomme") recordAction("give_pomme", 1);
    else if (food === "gateau") recordAction("give_gateau", 1);

    setFoodPanel(false);
    speciesSound(current.species, moodOf(current) !== "malade");
    setFx({
      id: Date.now(),
      kind: "nourrir",
      food: FOOD_ITEMS.find((item) => item.key === food)?.emoji,
    });
    setAnim("anim-eat");

    setTimeout(() => setAnim(null), 1600);
  };
  const purchaseFood = (food: FoodKey) => {
    const current = saveRef.current;
    const next = buyFood(current, food);

    if (
      next.coins === current.coins &&
      next.inventory[food] === current.inventory[food]
    ) {
      return;
    }

    commit(next);
    recordAction("purchase_paid", 1);
    recordAction("spend_coins", current.coins - next.coins);
  };
  const purchaseRemedy = () => {
    const current = saveRef.current;
    const next = buyRemedy(current);

    if (next.coins === current.coins && next.remedies === current.remedies) {
      return;
    }

    commit(next);
    recordAction("buy_remedy", 1);
    recordAction("purchase_paid", 1);
    recordAction("spend_coins", current.coins - next.coins);
  };
  const claimWelcomeCookie = () => {
    const current = saveRef.current;

    if (current.freeCookieClaimed) return;

    commit(claimFreeCookie(current));
  };
  const openShopAfterTutorial = () => {
    const current = saveRef.current;

    if (current.tutorial === "boutique" && !current.shopTutorialDone) {
      setShopWelcomeVisible(true);
    } else {
      setShopWelcomeVisible(false);
    }

    setShopPanel(true);
  };
  const bubble =
    greeting ??
    (save.tutorial !== "fini"
      ? TUTO_TEXT[save.tutorial]
      : sleeping
        ? "Zzz…"
        : mood === "malade"
          ? "Je ne me sens pas bien… un remède m'aiderait."
          : mood === "triste"
            ? "Je me sens un peu seul…"
            : mood === "fatigue"
              ? "Je suis tout fatigué…"
              : mood === "endormi"
                ? "*bâille* Bonjour…"
                : null);

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <img
        src={chambre}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      {sleeping && (
        <div className="pointer-events-none absolute inset-0 z-10 bg-night transition" />
      )}

      {/* Haut : 4 jauges + niveau */}
      <header className="relative z-20 space-y-2 p-3">
        <div className="flex items-center gap-2">
          <Logo className="text-3xl" />

          <div className="ml-auto flex min-w-0 items-center gap-1">
            {/* Progression permanente du joueur */}
            <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-card/90 px-2 py-1 shadow-soft">
              <Star className="h-4 w-4 fill-secondary text-secondary-foreground" />

              <span className="text-xs font-bold">Niv. {profileLevel}</span>

              <div className="h-2 w-10 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-primary"
                  style={{ width: `${profileXpInLevel}%` }}
                />
              </div>
            </div>

            {/* Solde de pièces */}
            <div className="flex shrink-0 items-center gap-1 rounded-full bg-card/90 px-2 py-1 text-xs font-bold shadow-soft">
              💰
              <span>{save.coins}</span>
            </div>

            <button
              type="button"
              onClick={() => setTab("profil")}
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-card/90 text-foreground shadow-soft transition hover:bg-card"
              aria-label="Paramètres"
              title="Paramètres"
            >
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2 rounded-full bg-card/90 px-3 py-2 shadow-soft">
          <Gauge
            label="Faim"
            icon={Utensils}
            value={save.gauges.faim}
            color="bg-gauge-faim"
          />
          <Gauge
            label="Joie"
            icon={Smile}
            value={save.gauges.joie}
            color="bg-gauge-joie"
          />
          <Gauge
            label="Énergie"
            icon={Zap}
            value={save.gauges.energie}
            color="bg-gauge-energie"
          />
          <Gauge
            label="Hygiène"
            icon={Droplets}
            value={save.gauges.hygiene}
            color="bg-gauge-hygiene"
          />
        </div>
      </header>

      {tab === "accueil" && (
        <main className="relative z-20 flex flex-1 min-h-0">
          <div className="relative flex flex-1 flex-col items-center justify-end pb-10">
            {bubble && (
              <div className="mb-2 max-w-[80%] rounded-3xl bg-card px-4 py-2 text-center text-sm font-bold shadow-soft anim-appear">
                {bubble}
              </div>
            )}
            <button
              type="button"
              onClick={() => setSheet(true)}
              className="flex flex-col items-center rounded-full bg-primary px-4 py-1.5 font-display font-bold text-primary-foreground shadow-soft"
              aria-label="Fiche d'identité"
            >
              <span className="text-[10px] leading-none opacity-80">
                Nv. {level}
              </span>
              <span className="flex items-center gap-1 text-lg leading-tight">
                {save.name} <IdCard className="h-4 w-4" />
              </span>
            </button>
            <div className="relative mt-1 h-[38vh] max-h-72 w-full">
              <img
                src={creatureImage}
                alt={save.name}
                className={`absolute inset-0 m-auto h-full object-contain transition-[filter] duration-1000 ${anim ?? sp.idle} ${mood === "malade" ? "grayscale-[70%] brightness-95" : mood === "triste" || mood === "fatigue" ? "saturate-50" : ""}`}
              />
              {fx && <Effects key={fx.id} kind={fx.kind} food={fx.food} />}
              {sleeping &&
                ["Z", "z", "z"].map((z, i) => (
                  <span
                    key={i}
                    className="anim-zzz absolute right-1/4 top-4 font-display text-3xl font-bold text-primary-foreground"
                    style={{ animationDelay: `${i * 0.6}s` }}
                  >
                    {z}
                  </span>
                ))}
            </div>
          </div>
          <div className="flex flex-col justify-center gap-2 pr-3">
            {ACTIONS.map((a) => {
              const tutorialActive = save.tutorial !== "fini";
              const tutoTarget = tutorialActive && save.tutorial === a.key;
              const dim = tutorialActive && !tutoTarget;

              return (
                <button
                  key={a.key}
                  type="button"
                  onClick={() => act(a.key)}
                  disabled={dim || (sleeping && a.key !== "dormir")}
                  aria-current={tutoTarget ? "step" : undefined}
                  className={`relative flex w-[72px] flex-col items-center rounded-2xl border-2 border-transparent bg-card/95 py-2 text-xs font-bold shadow-soft transition-all duration-200 active:translate-y-1 disabled:cursor-not-allowed ${
                    sleeping && a.key !== "dormir"
                      ? "opacity-40"
                      : getTutorialButtonClass(tutorialActive, tutoTarget)
                  }`}
                >
                  <TutorialHalo active={tutoTarget} />
                  <a.icon className="relative z-10 h-6 w-6 text-primary" />
                  <span className="relative z-10">
                    {sleeping && a.key === "dormir" ? "Réveiller" : a.label}
                  </span>
                </button>
              );
            })}

            {save.remedies > 0 && (
              <button
                type="button"
                disabled={sleeping}
                onClick={() => {
                  commit(giveRemedy(save));
                  speciesSound(save.species);
                  setFx({ id: Date.now(), kind: "caresser" });
                }}
                className="relative flex w-[72px] flex-col items-center rounded-2xl bg-accent py-2 text-xs font-bold text-accent-foreground shadow-soft disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Pill className="h-6 w-6" />
                Remède
                <span className="absolute -right-1 -top-1 rounded-full bg-primary px-1.5 text-[10px] text-primary-foreground">
                  {save.remedies}
                </span>
              </button>
            )}
          </div>
        </main>
      )}
      {tab === "jeux" && (
        <MiniGame
          onEnd={(score, performance, bonusXp = 0) => {
            commit(
              finishMiniGame(saveRef.current, score, performance, bonusXp),
            );
            recordAction("finish_minigame", 1);
            if (performance > 50) recordAction("win_minigame", 1);
            setTab("accueil");
          }}
          disabled={save.tutorial !== "fini"}
        />
      )}
      {tab === "profil" && <Profil save={save} onReset={onReset} />}

      {tab === "amis" && <Amis />}

      {/* Navigation fixe */}

      <nav className="relative z-20 grid grid-cols-6 gap-1 bg-card/95 p-2 shadow-soft">
        <NavBtn
          label="Accueil"
          icon={Home}
          active={tab === "accueil"}
          tutorialActive={save.tutorial !== "fini"}
          onClick={() => setTab("accueil")}
        />
        <NavBtn
          label="Village"
          icon={Map}
          locked={profileLevel < 5}
          tutorialActive={save.tutorial !== "fini"}
          onClick={() => {
            if (profileLevel < 5) {
              setLocked("Le village se débloquera au niveau 5.");
            } else {
              navigate({ to: "/village" });
            }
          }}
        />
        <NavBtn
          label="Boutique"
          icon={Store}
          active={shopPanel}
          tutorialActive={save.tutorial !== "fini"}
          tutorialTarget={
            save.tutorial === "boutique" && !save.shopTutorialDone
          }
          onClick={openShopAfterTutorial}
        />
        <NavBtn
          label="Jeux"
          icon={Joystick}
          active={tab === "jeux"}
          tutorialActive={save.tutorial !== "fini"}
          onClick={() => setTab("jeux")}
        />
        <NavBtn
          label="Quêtes"
          icon={ClipboardList}
          showDot={hasClaimableQuest}
          onClick={() => setQuestModalOpen(true)}
        />
        <NavBtn
          label="Amis"
          icon={User}
          active={tab === "amis"}
          onClick={() => setTab("amis")}
        />
      </nav>

      {sheet && (
        <Modal onClose={() => setSheet(false)}>
          <img src={sp.img} alt="" className="mx-auto h-32 object-contain" />

          <h3 className="mt-2 text-center font-display text-2xl font-bold">
            {save.name}
          </h3>

          <dl className="mt-3 grid grid-cols-2 gap-x-2 gap-y-2 text-sm">
            <dt className="text-muted-foreground">Niveau</dt>

            <dd className="min-w-0">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold">Nv. {level}</span>

                <span className="text-muted-foreground">
                  {level >= POPOP_CONFIG.maxLevel
                    ? "MAX"
                    : `${save.xp % POPOP_CONFIG.xpPerLevel}/${POPOP_CONFIG.xpPerLevel} XP`}
                </span>
              </div>

              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{
                    width: `${
                      level >= POPOP_CONFIG.maxLevel
                        ? 100
                        : save.xp % POPOP_CONFIG.xpPerLevel
                    }%`,
                  }}
                />
              </div>
            </dd>
            <dt className="flex min-w-0 items-center gap-2 text-muted-foreground">
              <span className="shrink-0">Espèce</span>
            </dt>
            <dd className="min-w-0 font-bold">{sp.label}</dd>

            <dt className="text-muted-foreground">Stade de vie</dt>
            <dd className="min-w-0 font-bold">Bébé</dd>
          </dl>
        </Modal>
      )}

      {questModalOpen && (
        <Modal onClose={() => setQuestModalOpen(false)}>
          <div className="max-h-[75vh] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="text-center">
              <h3 className="font-display text-2xl font-bold text-[#7B4F32]">Journal des Quêtes</h3>
              <p className="mt-1 text-[12px] text-[#B58A6A]">Suivez votre progression</p>
            </div>
            <QuestPanel
              scrollable={false}
              activeQuests={activeQuests}
              onClaim={(questId) => {
                const result = claimReward(questId);
                if (result.success && result.rewards) {
                  const quest = Object.values(activeQuests).flat().find((q) => q.questId === questId);
                  setPendingQuestReward({ reward: result.rewards, title: quest?.quest?.title });
                }
              }}
              onAccept={() => {}}
              onMilestoneClaim={(questId, threshold) => {
                const result = claimMilestone(questId, threshold);
                if (result.success && result.rewards) {
                  const quest = Object.values(activeQuests).flat().find((q) => q.questId === questId);
                  setPendingQuestReward({
                    reward: result.rewards,
                    title: quest?.quest?.title,
                    isMilestone: true,
                    milestonePercent: Math.round(threshold * 100),
                  });
                }
              }}
              canAcceptMore={canAcceptMore}
              profileLevel={profileLevel}
            />
          </div>
        </Modal>
      )}

      {pendingQuestReward && (
        <QuestRewardsToast
          reward={pendingQuestReward.reward}
          onClose={() => setPendingQuestReward(null)}
          questTitle={pendingQuestReward.title}
          isMilestone={pendingQuestReward.isMilestone}
          milestonePercent={pendingQuestReward.milestonePercent}
        />
      )}

      {foodPanel && (
        <Modal onClose={() => setFoodPanel(false)}>
          <h3 className="mb-4 text-center font-display text-2xl font-bold">
            Choisir un aliment
          </h3>

          <div className="grid grid-cols-2 gap-3">
            {FOOD_ITEMS.map((food) => {
              const quantity = save.inventory[food.key];

              return (
                <button
                  key={food.key}
                  type="button"
                  onClick={() => feed(food.key)}
                  disabled={quantity <= 0 || sleeping}
                  className="flex flex-col items-center rounded-2xl bg-muted p-4 shadow-soft transition active:scale-95 disabled:opacity-40"
                >
                  <span className="text-4xl">{food.emoji}</span>

                  <span className="mt-2 font-bold">
                    {POPOP_CONFIG.foods[food.key].label}
                  </span>

                  <span className="text-sm text-muted-foreground">
                    Stock : {quantity}
                  </span>
                </button>
              );
            })}
          </div>
        </Modal>
      )}

      {shopPanel && (
        <Modal
          onClose={() => {
            setShopPanel(false);
            setShopWelcomeVisible(false);
          }}
        >
          <div className="max-h-[75vh] overflow-y-auto">
            <h3 className="text-center font-display text-2xl font-bold">
              🏪 Boutique Pop'Op
            </h3>

            {shopWelcomeVisible && (
              <div className="mt-3 rounded-2xl border border-primary/30 bg-muted p-4 text-center">
                <p className="font-bold">
                  Bienvenue dans la boutique Pop'Op ! 🥰
                </p>

                <p className="mt-2 text-sm text-muted-foreground">
                  Tu peux acheter de délicieux aliments pour ton compagnon. Et
                  pour commencer, voici ton cadeau de bienvenue !
                </p>

                <p className="mt-3 text-lg font-bold text-primary">
                  🎁 {POPOP_CONFIG.tutorialRewardRemedies} remède offert !
                </p>

                <button
                  type="button"
                  onClick={() => {
                    commit(finishShopTutorial(saveRef.current));
                    setShopWelcomeVisible(false);
                  }}
                  className="mt-4 w-full rounded-full bg-primary px-4 py-3 font-bold text-primary-foreground shadow-soft"
                >
                  Recevoir mon cadeau !
                </button>
              </div>
            )}

            <div className="mt-4 grid grid-cols-2 gap-3">
              {FOOD_ITEMS.map((food) => {
                const item = POPOP_CONFIG.foods[food.key];
                const quantity = save.inventory[food.key];
                const canBuy = save.coins >= item.price;

                return (
                  <div
                    key={food.key}
                    className="flex flex-col items-center rounded-2xl bg-muted p-3 text-center"
                  >
                    <span className="text-4xl">{food.emoji}</span>

                    <span className="mt-2 font-bold">{item.label}</span>

                    <span className="text-sm text-muted-foreground">
                      Stock : {quantity}
                    </span>

                    <span className="mt-1 font-bold">💰 {item.price}</span>

                    <button
                      type="button"
                      onClick={() => purchaseFood(food.key)}
                      disabled={!canBuy}
                      className="mt-2 w-full rounded-full bg-primary px-2 py-2 text-sm font-bold text-primary-foreground disabled:opacity-40"
                    >
                      Acheter
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 flex items-center gap-3 rounded-2xl bg-muted p-3">
              <img src={remede} alt="" className="h-16 w-16 shrink-0" />
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="font-bold">Remède</span>
                <span className="text-sm text-muted-foreground">
                  Soigne ton Pop'Op (+{POPOP_CONFIG.remedyRestore} % partout)
                </span>
                <span className="text-sm text-muted-foreground">
                  Stock : {save.remedies}
                </span>
                <span className="mt-0.5 font-bold">
                  💰 {POPOP_CONFIG.remedyPrice}
                </span>
              </div>
              <button
                type="button"
                onClick={purchaseRemedy}
                disabled={save.coins < POPOP_CONFIG.remedyPrice}
                className="shrink-0 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground disabled:opacity-40"
              >
                Acheter
              </button>
            </div>
          </div>
        </Modal>
      )}

      {discoveryStep && (
        <Modal onClose={() => setDiscoveryStep(null)}>
          {discoveryStep === "village" ? (
            <>
              <div className="text-center text-4xl">🏡</div>
              <h3 className="mt-3 text-center font-display text-2xl font-bold">
                Bienvenue au Village !
              </h3>
              <p className="mt-3 text-center text-sm text-muted-foreground">
                Ton aventure s'agrandit ! Le Village se prépare à t'accueillir.
                De petits lieux, des personnages et de nouvelles découvertes
                viendront enrichir ton univers au fil des prochaines évolutions.
              </p>
              <div className="mt-5 flex justify-center">
                <Btn
                  onClick={() => {
                    commit({
                      ...saveRef.current,
                      villageTutorialDone: true,
                    });
                    setDiscoveryStep("amis");
                  }}
                >
                  Découvrir la suite
                </Btn>
              </div>
            </>
          ) : (
            <>
              <div className="text-center text-4xl">🤝</div>
              <h3 className="mt-3 text-center font-display text-2xl font-bold">
                Découvre les Amis !
              </h3>
              <p className="mt-3 text-center text-sm text-muted-foreground">
                Tu pourras bientôt partager ton code ami, rendre visite aux
                compagnons des autres joueurs, offrir des cadeaux et échanger
                grâce à des messages prédéfinis.
              </p>
              <div className="mt-5 flex justify-center">
                <Btn
                  onClick={() => {
                    commit({
                      ...saveRef.current,
                      friendsTutorialDone: true,
                    });
                    setDiscoveryStep(null);
                  }}
                >
                  Super, c'est parti !
                </Btn>
              </div>
            </>
          )}
        </Modal>
      )}
      {locked && (
        <Modal onClose={() => setLocked(null)}>
          <p className="flex items-center gap-2 font-bold">
            <Lock className="h-5 w-5 shrink-0" />
            {locked}
          </p>
        </Modal>
      )}
    </div>
  );
}

function Gauge({
  label,
  icon: Icon,
  value,
  color,
}: {
  label: string;
  icon: typeof Heart;
  value: number;
  color: string;
}) {
  return (
    <div
      className="flex min-w-0 items-center gap-1"
      title={`${label} : ${Math.round(value)} %`}
    >
      <Icon className="h-4 w-4 shrink-0 text-foreground" aria-label={label} />
      <div
        className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted"
        role="meter"
        aria-label={label}
        aria-valuenow={Math.round(value)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full ${color} transition-all duration-500`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function getTutorialButtonClass(
  tutorialActive: boolean,
  tutorialTarget: boolean,
  locked = false,
) {
  if (tutorialTarget) {
    return "z-10 scale-105 border-4 border-white ring-4 ring-amber-400 shadow-[0_0_18px_5px_rgba(245,158,11,0.65)] opacity-100";
  }

  if (tutorialActive) {
    return "opacity-80";
  }

  return locked ? "opacity-60" : "opacity-100";
}

function TutorialHalo({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -inset-1 rounded-[1.1rem] border-4 border-amber-400 animate-ping"
    />
  );
}

function NavBtn({
  label,
  icon: Icon,
  active,
  locked,
  tutorialActive,
  tutorialTarget,
  showDot,
  onClick,
}: {
  label: string;
  icon: typeof Heart;
  active?: boolean;
  locked?: boolean;
  tutorialActive?: boolean;
  tutorialTarget?: boolean;
  showDot?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={tutorialTarget ? "step" : undefined}
      className={`relative flex flex-col items-center rounded-2xl border-2 border-transparent py-1.5 text-[11px] font-bold transition-all duration-200 ${
        active
          ? "bg-primary text-primary-foreground"
          : locked
            ? "text-muted-foreground"
            : "text-foreground"
      } ${getTutorialButtonClass(
        tutorialActive ?? false,
        tutorialTarget ?? false,
        locked ?? false,
      )}`}
    >
      <TutorialHalo active={tutorialTarget ?? false} />
      <Icon className="relative z-10 h-5 w-5" />
      <span className="relative z-10">{label}</span>
      {locked && <Lock className="absolute right-2 top-1 z-10 h-3 w-3" />}
      {showDot && !locked && (
        <span
          aria-hidden="true"
          className="absolute right-2 top-1 z-10 h-2.5 w-2.5 rounded-full bg-violet-500 ring-2 ring-white"
        />
      )}
    </button>
  );
}

function Effects({ kind, food }: { kind: ActionKey; food?: string }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const items =
    kind === "caresser"
      ? ["💗", "💕", "💗"]
      : kind === "laver"
        ? ["💧", "🧼", "💧", "🧼"]
        : kind === "jouer"
          ? ["✨", "⭐", "✨"]
          : [];

  return (
    <div className="pointer-events-none absolute inset-0">
      {kind === "nourrir" && (
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-4xl anim-appear">
          {food ?? "🍓"}
        </span>
      )}

      {kind !== "nourrir" &&
        items.map((e, i) => (
          <span
            key={i}
            className="anim-rise absolute text-3xl"
            style={{
              left: `${25 + i * 18}%`,
              top: "45%",
              animationDelay: `${i * 0.15}s`,
            }}
          >
            {e}
          </span>
        ))}
    </div>
  );
}

function MiniGame({
  onEnd,
  disabled,
}: {
  onEnd: (score: number, performance: number, bonusXp?: number) => void;
  disabled: boolean;
}) {
  const [selectedGame, setSelectedGame] = useState<
    "menu" | "stars" | "pairs" | "snake" | "galets"
  >("menu");

  if (disabled) {
    return (
      <main className="relative z-20 flex flex-1 items-center justify-center p-5">
        <div className="w-full rounded-3xl bg-card/95 p-5 text-center shadow-soft">
          <h2 className="font-display text-2xl font-bold">Les mini-jeux</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Termine d'abord les premiers soins sur l'accueil.
          </p>
        </div>
      </main>
    );
  }

  if (selectedGame === "stars") {
    return (
      <PluieEtoiles onEnd={onEnd} onBack={() => setSelectedGame("menu")} />
    );
  }

  if (selectedGame === "pairs") {
    return (
      <PetitesPaires onEnd={onEnd} onBack={() => setSelectedGame("menu")} />
    );
  }

  if (selectedGame === "snake") {
    return <Snake onEnd={onEnd} onBack={() => setSelectedGame("menu")} />;
  }

  if (selectedGame === "galets") {
    return <Galets onEnd={onEnd} onBack={() => setSelectedGame("menu")} />;
  }

  return (
    <main className="relative z-20 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden p-5">
      <div className="w-full rounded-3xl border-2 border-primary/70 bg-[#F4E4DA] p-5 text-center shadow-soft">
        <h2 className="font-display text-2xl font-bold">Les mini-jeux</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Choisis ton jeu et amuse-toi !
        </p>
      </div>

      <button
        type="button"
        onClick={() => setSelectedGame("stars")}
        className="rounded-3xl bg-card/95 p-5 text-left shadow-soft transition-transform hover:scale-[1.02]"
      >
        <span className="text-4xl">⭐</span>
        <h3 className="mt-2 font-display text-xl font-bold">Pluie d'étoiles</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Attrape un maximum d'étoiles en 20 secondes !
        </p>
      </button>

      <button
        type="button"
        onClick={() => setSelectedGame("pairs")}
        className="rounded-3xl bg-card/95 p-5 text-left shadow-soft transition-transform hover:scale-[1.02]"
      >
        <span className="text-4xl">🧠</span>
        <h3 className="mt-2 font-display text-xl font-bold">Petites paires</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Retrouve toutes les paires de cartes !
        </p>
      </button>
      <button
        type="button"
        onClick={() => setSelectedGame("snake")}
        className="rounded-3xl bg-card/95 p-5 text-left shadow-soft transition-transform hover:scale-[1.02]"
      >
        <span className="text-4xl">🐍</span>
        <h3 className="mt-2 font-display text-xl font-bold">Snake</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Guide ton serpent et récupère un maximum de friandises !
        </p>
      </button>

      <button
        type="button"
        onClick={() => setSelectedGame("galets")}
        className="rounded-3xl bg-card/95 p-5 text-left shadow-soft transition-transform hover:scale-[1.02]"
      >
        <span className="text-4xl">🧩</span>
        <h3 className="mt-2 font-display text-xl font-bold">Galets</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Remplis des rangées en tournant des galets et déclenche la vague !
        </p>
      </button>
    </main>
  );
}

function PluieEtoiles({
  onEnd,
  onBack,
}: {
  onEnd: (score: number, performance: number, bonusXp?: number) => void;
  onBack: () => void;
}) {
  const [running, setRunning] = useState(false);
  const [time, setTime] = useState(20);
  const [score, setScore] = useState(0);

  const [star, setStar] = useState<{
    position: number;
    type: "yellow" | "red";
  } | null>(null);

  const [done, setDone] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [successfulHits, setSuccessfulHits] = useState(0);
  const [bonusXp, setBonusXp] = useState(0);

  const streakRef = useRef(0);
  const redQueuedRef = useRef(false);

  useEffect(() => {
    if (!running) return;

    const t = setInterval(() => setTime((v) => v - 1), 1000);

    const s = setInterval(() => {
      const type = redQueuedRef.current ? "red" : "yellow";

      if (type === "red") {
        redQueuedRef.current = false;
      }

      setStar({
        position: Math.floor(Math.random() * 9),
        type,
      });
    }, 600);

    return () => {
      clearInterval(t);
      clearInterval(s);
    };
  }, [running]);

  useEffect(() => {
    if (running && time <= 0) {
      setRunning(false);
      setStar(null);
      redQueuedRef.current = false;
      setDone(true);
    }
  }, [time, running]);

  return (
    <main className="relative z-20 flex flex-1 flex-col items-center min-h-0 overflow-y-auto gap-4 p-5">
      <MiniGameBackButton onBack={onBack} className="self-start shrink-0" />

      <div className="flex-1 w-full flex items-center justify-center min-h-0">
        <div className="-translate-y-2 w-full rounded-3xl bg-card/95 p-5 text-center shadow-soft">
          <h2 className="font-display text-2xl font-bold">Pluie d'étoiles</h2>

          {!running && !done ? (
            <>
              <p className="text-sm text-muted-foreground">
                Attrape un maximum d'étoiles en 20 secondes !
              </p>

              <p className="mt-2 text-sm font-bold">
                ⭐ Enchaîne 5 étoiles jaunes sans faute pour faire apparaître une étoile rouge ! <span className="inline-block text-xxl leading-none text-[#FA5252]">★</span>
              </p>
              <p className="text-sm text-destructive font-bold">
                Une étoile rouge attrapée rapporte +4 XP bonus.
              </p>

              <Btn
                className="mt-3"
                onClick={() => {
                  setScore(0);
                  setAttempts(0);
                  setSuccessfulHits(0);
                  setBonusXp(0);
                  setStar(null);
                  setTime(20);
                  setDone(false);

                  streakRef.current = 0;
                  redQueuedRef.current = false;

                  setRunning(true);
                }}
              >
                Commencer
              </Btn>
            </>
          ) : running ? (
            <p className="font-bold">
              ⏱ {time}s · ⭐ {score} · <span className="inline-block text-xxl leading-none text-[#FA5252]">★</span> +{bonusXp} XP
            </p>
          ) : (
            <>
              <p className="font-bold">
                Bravo ! {score} étoiles jaunes attrapées.
              </p>

              {bonusXp > 0 && (
                <p className="mt-2 text-sm font-bold text-destructive">
                  <span className="inline-block text-xxl leading-none text-[#FA5252]">★</span> Bonus étoiles rouges : +{bonusXp} XP !
                </p>
              )}

              <Btn
                className="mt-3"
                onClick={() => {
                  const accuracy = attempts > 0 ? successfulHits / attempts : 0;

                  const scoreRatio = Math.min(score / 15, 1);

                  const performance = Math.round(
                    (scoreRatio * 0.65 + accuracy * 0.35) * 100,
                  );

                  onEnd(score, performance, bonusXp);
                }}
              >
                Retour au compagnon
              </Btn>
            </>
          )}
        </div>
      </div>

      {running && (
        <div className="-translate-y-2 grid w-full grid-cols-3 gap-3">
          {Array.from({ length: 9 }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={
                star?.position === i
                  ? star.type === "red"
                    ? "Étoile rouge bonus"
                    : "Étoile jaune"
                  : "Case vide"
              }
              onClick={() => {
                setAttempts((a) => a + 1);

                if (star?.position === i) {
                  setSuccessfulHits((h) => h + 1);

                  if (star.type === "yellow") {
                    setScore((s) => s + 1);

                    streakRef.current += 1;

                    if (streakRef.current >= 5) {
                      redQueuedRef.current = true;
                      streakRef.current = 0;
                    }
                  } else {
                    setBonusXp((xp) => xp + 4);
                    streakRef.current = 0;
                  }

                  setStar(null);
                  uiSound();
                } else {
                  // Une erreur casse la série de 5 étoiles jaunes.
                  streakRef.current = 0;
                }
              }}
              className="flex aspect-square items-center justify-center rounded-3xl bg-card/80 shadow-soft"
            >
              {star?.position === i && (
                <Star
                  className={`h-12 w-12 anim-appear ${
                    star.type === "red"
                      ? "fill-destructive text-destructive"
                      : "fill-secondary text-secondary-foreground"
                  }`}
                />
              )}
            </button>
          ))}
        </div>
      )}
    </main>
  );
}

function PetitesPaires({
  onEnd,
  onBack,
}: {
  onEnd: (score: number, performance: number) => void;
  onBack: () => void;
}) {
  const [difficulty, setDifficulty] = useState(3);
  const [cards, setCards] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [checking, setChecking] = useState(false);

  const finished = cards.length > 0 && matched.length === cards.length;

  function startGame(pairCount: number) {
    const symbols = ["🍓", "🍎", "🍪", "🎂", "🐱", "🤖", "🐉", "👻"];
    const deck = [
      ...symbols.slice(0, pairCount),
      ...symbols.slice(0, pairCount),
    ];

    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    setDifficulty(pairCount);
    setCards(deck);
    setFlipped([]);
    setMatched([]);
    setAttempts(0);
    setChecking(false);
  }

  function flipCard(index: number) {
    if (
      checking ||
      flipped.includes(index) ||
      matched.includes(index) ||
      finished
    ) {
      return;
    }

    if (flipped.length === 0) {
      setFlipped([index]);
      return;
    }

    const firstIndex = flipped[0];
    const nextFlipped = [firstIndex, index];

    setFlipped(nextFlipped);
    setAttempts((value) => value + 1);
    setChecking(true);

    if (cards[firstIndex] === cards[index]) {
      setMatched((current) => [...current, ...nextFlipped]);
      setFlipped([]);
      setChecking(false);
      uiSound();
    } else {
      window.setTimeout(() => {
        setFlipped([]);
        setChecking(false);
      }, 750);
    }
  }

  return (
    <main className="relative z-20 flex min-h-0 flex-1 flex-col items-center gap-4 overflow-hidden p-5">
      <MiniGameBackButton onBack={onBack} className="self-start shrink-0" />

      <div className="w-full shrink-0 rounded-3xl bg-card/95 p-5 text-center shadow-soft">
        <h2 className="font-display text-2xl font-bold">Petites paires</h2>
        {cards.length > 0 && (
          <div className="mt-2 flex justify-center gap-5 text-sm font-bold">
            <span>🧠 {difficulty} paires</span>
            <span>🔄 {attempts} tentatives</span>
          </div>
        )}
      </div>

      <div className="min-h-0 w-full flex-1 overflow-x-hidden overflow-y-auto">
        <div className="mx-auto flex min-h-full w-full max-w-[560px] flex-col items-center justify-center gap-4">
          {cards.length === 0 ? (
            <div className="w-full rounded-3xl bg-card p-5 text-center shadow-soft">
              <p className="mt-2 text-sm text-muted-foreground">
                Choisis ton niveau pour commencer.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  {
                    count: 3,
                    title: "Facile",
                    description:
                      "3 paires · 6 cartes · grille 3 colonnes × 2 rangées",
                  },
                  {
                    count: 6,
                    title: "Moyen",
                    description:
                      "6 paires · 12 cartes · grille 4 colonnes × 3 rangées",
                  },
                  {
                    count: 8,
                    title: "Difficile",
                    description:
                      "8 paires · 16 cartes · grille 4 colonnes × 4 rangées",
                  },
                ].map(({ count, title, description }) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => startGame(count)}
                    className="w-full rounded-2xl border-2 border-border bg-background p-3 text-left transition hover:border-primary"
                  >
                    <span className="block font-bold">{title}</span>
                    <span className="text-xs text-muted-foreground">
                      {description}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {finished && (
                <div className="w-full rounded-3xl bg-card/95 p-5 text-center shadow-soft">
                  <p className="mt-2 font-bold">
                    Bravo ! Toutes les paires sont retrouvées 🎉
                  </p>
                  <Btn
                    className="mt-3"
                    onClick={() => {
                      const performance = Math.round(
                        Math.max(
                          0,
                          Math.min(
                            100,
                            100 -
                              ((attempts - difficulty) / (difficulty * 3)) *
                                100,
                          ),
                        ),
                      );

                      onEnd(difficulty, performance);
                    }}
                  >
                    Récupérer mes récompenses
                  </Btn>
                </div>
              )}

              <div
                className={`mx-auto grid w-full max-w-[560px] gap-3 ${
                  difficulty === 3 ? "grid-cols-3" : "grid-cols-4"
                }`}
              >
                {cards.map((symbol, index) => {
                  const isVisible =
                    flipped.includes(index) || matched.includes(index);

                  return (
                    <button
                      key={index}
                      type="button"
                      aria-label={isVisible ? symbol : "Carte cachée"}
                      disabled={matched.includes(index) || checking || finished}
                      onClick={() => flipCard(index)}
                      className={`flex aspect-square items-center justify-center rounded-2xl text-3xl shadow-soft transition-all ${
                        matched.includes(index)
                          ? "bg-primary/20"
                          : isVisible
                            ? "bg-card"
                            : "bg-secondary/80"
                      }`}
                    >
                      {isVisible ? symbol : "❔"}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
import Galets from "./Galets.tsx";

function Profil({ save, onReset }: { save: PopopSave; onReset: () => void }) {
  const [confirm, setConfirm] = useState(false);
  return (
    <main className="relative z-20 flex flex-1 flex-col gap-3 overflow-y-auto p-5">
      <div className="rounded-3xl bg-card/95 p-5 shadow-soft">
        <h2 className="font-display text-2xl font-bold">Profil</h2>
        <p className="mt-2 text-sm">
          <b>Mode :</b> invité — sauvegarde locale uniquement.
        </p>
        <p className="text-sm text-muted-foreground">
          Effacer les données du navigateur ou changer d'appareil fera perdre la
          partie. La connexion par e-mail arrivera bientôt.
        </p>
        <p className="mt-2 text-sm">
          <b>Remèdes en réserve :</b> {save.remedies}
        </p>
      </div>
      <div className="rounded-3xl bg-card/95 p-5 shadow-soft">
        {!confirm ? (
          <button
            type="button"
            className="text-sm font-bold text-destructive"
            onClick={() => setConfirm(true)}
          >
            Recommencer une nouvelle partie
          </button>
        ) : (
          <div>
            <p className="text-sm">
              Ta partie actuelle sera effacée de cet appareil. Continuer ?
            </p>
            <div className="mt-2 flex gap-3">
              <button
                type="button"
                className="text-sm font-bold"
                onClick={() => setConfirm(false)}
              >
                Annuler
              </button>
              <button
                type="button"
                className="text-sm font-bold text-destructive"
                onClick={onReset}
              >
                Effacer
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

function Amis() {
  return (
    <main className="relative z-20 flex flex-1 flex-col gap-3 overflow-y-auto p-5">
      <div className="rounded-3xl border-2 border-primary/70 bg-[#F4E4DA] p-5 text-center shadow-soft">
        <h2 className="font-display text-2xl font-bold">Mes amis</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Bienvenue dans ton petit espace entre amis !
        </p>
      </div>

      <div className="rounded-3xl bg-card/95 p-5 shadow-soft">
        <h3 className="font-display text-lg font-bold">Ton code ami</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Tu pourras bientôt partager ton code pour retrouver tes amis sur
          Pop’Op.
        </p>
        <div className="mt-1 rounded-2xl bg-secondary/60 p-2 text-center">
          <span className="text-sm font-bold text-muted-foreground">
            Code ami bientôt disponible
          </span>
        </div>
      </div>

      <div className="rounded-3xl bg-card/95 p-5 shadow-soft">
        <h3 className="font-display text-lg font-bold">Tes amis</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Tu n'as pas encore d'amis. Ils apparaîtront ici lorsque tu en
          ajouteras !
        </p>
      </div>
      <div className="mt-auto rounded-3xl border-2 border-primary/70 bg-[#F4E4DA] p-5 text-center shadow-soft">
        <h3 className="font-display text-lg font-bold">
          Les rencontres arrivent bientôt !
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Visiter les maisons, offrir des cadeaux et partager des petits
          messages… Tout cela prendra bientôt vie dans Pop’Op.
        </p>
      </div>
    </main>
  );
}
