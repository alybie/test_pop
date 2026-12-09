import { Compass, Hand, HelpCircle, LocateFixed, MousePointerClick, PawPrint, X, ZoomIn } from "lucide-react";
import CreatureCard from "./CreatureCard";
import TownHallModal from "./TownHallModal";
import { useVillage } from "../core/VillageContext";

const BUTTON =
  "pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/70 text-[#8B5E3C] shadow-[0_12px_26px_-14px_rgba(120,70,40,0.85)] backdrop-blur transition active:scale-95 hover:bg-white";

export default function VillageHUD() {
  const { selected, recenter, hintOpen, setHintOpen, townHallOpen } = useVillage();

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <header className="absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-6">
        <div className="flex flex-col">
          <h1
            className="font-display text-[2.1rem] leading-none tracking-tight text-primary drop-shadow-[0_3px_0_var(--card)] sm:text-4xl"
          >
            Pop&apos;op
          </h1>
          <p className="mt-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#7B4F32]/85">
            <PawPrint className="h-3 w-3" />
            Place Centrale
          </p>
        </div>

        <div className="flex gap-2">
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
          </ul>
        </div>
      )}

      {!selected && (
        <div className="absolute inset-x-0 bottom-4 flex justify-center px-4">
          <p className="rounded-full border border-white/60 bg-white/60 px-4 py-2 text-[11px] font-semibold text-[#7B4F32]/85 shadow-sm backdrop-blur">
            Glisse pour explorer · Pince pour zoomer
          </p>
        </div>
      )}

      {!selected && (
        <div className="absolute bottom-4 right-4 hidden h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white/50 text-[#8B5E3C]/80 backdrop-blur sm:flex">
          <Compass className="h-5 w-5" />
        </div>
      )}

      {selected && <CreatureCard creature={selected} />}
      {townHallOpen && <TownHallModal />}
    </div>
  );
}