import { Heart, X } from "lucide-react";
import { toast } from "sonner";
import { useVillage } from "../core/VillageContext";
import { SPECIES } from "../entities/species";

export default function CreatureCard({ creature }) {
  const { setSelected } = useVillage();
  const species = SPECIES[creature.species];
  if (!species) return null;

  return (
    <div className="pointer-events-auto absolute inset-x-3 bottom-3 mx-auto max-w-sm rounded-[1.75rem] border border-white/70 bg-[#FFF8EC]/95 p-4 shadow-[0_26px_60px_-26px_rgba(120,70,40,0.8)] backdrop-blur sm:bottom-6">
      <div className="flex items-start gap-3">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white bg-[#FFF1DC]">
          <img
            src={species.avatar}
            alt={species.name}
            className="h-full w-full object-cover mix-blend-multiply"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-xl leading-none text-[#7B4F32]">{creature.name}</h2>
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#5B4032]"
              style={{ backgroundColor: species.accent }}
            >
              {species.name}
            </span>
          </div>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#B58A6A]">
            {species.tagline} · te regarde
          </p>
          <p className="mt-1.5 text-[13px] leading-snug text-[#8B6A55]">{species.description}</p>
        </div>

        <button
          type="button"
          onClick={() => setSelected(null)}
          aria-label="Fermer la fiche"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#B58A6A] transition hover:bg-[#F6E7D2]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => toast(`${creature.name} ronronne de bonheur ✨`)}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#E68C5E] px-3 py-2.5 text-[13px] font-bold text-white shadow-[0_10px_20px_-12px_rgba(200,110,70,0.9)] transition active:scale-[0.98] hover:bg-[#DD7F50]"
        >
          <Heart className="h-4 w-4" />
          Un câlin
        </button>
        <button
          type="button"
          onClick={() => setSelected(null)}
          className="rounded-full border border-[#EAD7BA] px-4 py-2.5 text-[13px] font-semibold text-[#8B6A55] transition hover:bg-[#F6E7D2]"
        >
          Continuer la balade
        </button>
      </div>
    </div>
  );
}