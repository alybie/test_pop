import { MessageCircle, X } from "lucide-react";
import { useEffect } from "react";
import { useVillage } from "../../core/VillageContext";
import { SPECIES } from "../../entities/species";
import { useImmersiveState } from "./immersiveStore";

export default function ImmersiveDialogue({ store, npc, lines, placeLabel }) {
  const { near, talking, line } = useImmersiveState(store);
  const { place, setPlace } = useVillage();
  const species = SPECIES[npc.species];

  useEffect(() => {
    if (talking && place) setPlace(null);
  }, [talking, place, setPlace]);

  if (!talking) {
    if (!near || place) return null;
    return (
      <div className="pointer-events-none absolute inset-x-0 bottom-20 z-20 flex justify-center px-4 [@media(pointer:coarse)]:pl-32">
        <button
          type="button"
          onClick={() => store.talk(true)}
          className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/70 bg-[#FFF8EC]/95 px-4 py-2.5 text-[13px] font-bold text-[#7B4F32] shadow-[0_18px_40px_-20px_rgba(120,70,40,0.9)] backdrop-blur transition active:scale-95"
        >
          <MessageCircle className="h-4 w-4 text-[#E68C5E]" />
          Parler à {npc.name}
        </button>
      </div>
    );
  }

  const last = line >= lines.length - 1;

  const advance = () => {
    if (last) {
      store.talk(false);
      return;
    }
    store.set({ line: line + 1 });
  };

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center px-3 sm:bottom-6">
      <div className="pointer-events-auto w-full max-w-sm overflow-hidden rounded-[1.6rem] border border-white/70 bg-[#FFF8EC]/95 shadow-[0_26px_60px_-26px_rgba(120,70,40,0.85)] backdrop-blur">
        <div className="flex items-start gap-3 p-4">
          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-white bg-[#FFF1DC]">
            <img
              src={species.avatar}
              alt={species.name}
              className="h-full w-full mix-blend-multiply"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="font-display text-lg leading-none text-[#7B4F32]">{npc.name}</p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#B58A6A]">
              {species.name} · {placeLabel}
            </p>
            <p className="mt-1.5 text-[13px] leading-snug text-[#8B6A55]">{lines[line]}</p>
          </div>

          <button
            type="button"
            onClick={() => store.talk(false)}
            aria-label="Fermer le dialogue"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#B58A6A] transition hover:bg-[#F6E7D2]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#F1DFC6] px-4 py-2.5">
          <div className="flex gap-1.5">
            {lines.map((_, index) => (
              <span
                key={index}
                className={
                  index === line
                    ? "h-1.5 w-5 rounded-full bg-[#E68C5E]"
                    : "h-1.5 w-1.5 rounded-full bg-[#EBD6BC]"
                }
              />
            ))}
          </div>
          <button
            type="button"
            onClick={advance}
            className="rounded-full bg-[#E68C5E] px-4 py-2 text-[12px] font-bold text-white shadow-[0_10px_20px_-12px_rgba(200,110,70,0.9)] transition active:scale-95 hover:bg-[#DD7F50]"
          >
            {last ? "À tout à l'heure" : "Suivant"}
          </button>
        </div>
      </div>
    </div>
  );
}