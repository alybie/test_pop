import { Clock, X } from "lucide-react";
import { useVillage } from "../core/VillageContext";

const STATS = [
  { label: "Habitants", value: "4" },
  { label: "Quartiers", value: "3" },
  { label: "Bonheur", value: "98%" },
];

const DISTRICTS = [
  { name: "Résidentiel", path: "Chemin du Sud", color: "#8DBE6A" },
  { name: "Verger", path: "Chemin de l'Ouest", color: "#F0B36A" },
  { name: "Plage", path: "Chemin de l'Est", color: "#7FC7D9" },
];

export default function TownHallModal() {
  const { setTownHallOpen } = useVillage();

  return (
    <div
      className="pointer-events-auto fixed inset-0 z-20 flex items-end justify-center bg-[#5B3B2A]/35 p-3 backdrop-blur-sm sm:items-center"
      onClick={() => setTownHallOpen(false)}
    >
      <div
        className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-[1.75rem] border border-white/70 bg-[#FFF8EC] shadow-[0_30px_80px_-30px_rgba(80,45,25,0.8)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative h-36 w-full bg-gradient-to-br from-[#F6E7D2] to-[#E8D4B4]">
          <div className="absolute inset-0 bg-gradient-to-t from-[#FFF8EC] via-[#FFF8EC]/10 to-transparent" />
          <button
            type="button"
            onClick={() => setTownHallOpen(false)}
            aria-label="Fermer"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-[#8B5E3C] shadow-sm backdrop-blur transition hover:bg-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-5 pb-5">
          <h2 className="font-display text-2xl leading-none text-[#7B4F32]">Hôtel de Ville</h2>
          <p className="mt-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#B58A6A]">
            <Clock className="h-3 w-3" />
            Place Centrale · heure dorée
          </p>

          <p className="mt-3 text-[13.5px] leading-relaxed text-[#8B6A55]">
            C&apos;est le cœur du village : on y sonne les cloches du coucher de soleil, on y prépare
            les fêtes de saison et les Pop&apos;op viennent s&apos;y raconter leur journée.
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#F0E0C8] bg-white/70 px-2 py-2.5 text-center"
              >
                <p className="font-display text-lg leading-none text-[#7B4F32]">{stat.value}</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[#B58A6A]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.22em] text-[#B58A6A]">
            Les chemins du village
          </p>
          <ul className="mt-2 space-y-1.5">
            {DISTRICTS.map((district) => (
              <li
                key={district.name}
                className="flex items-center gap-2.5 rounded-2xl bg-[#FBF0DE] px-3 py-2"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: district.color }}
                />
                <span className="flex-1 text-[13px] font-semibold text-[#7B4F32]">
                  {district.name}
                </span>
                <span className="text-[11px] text-[#B58A6A]">{district.path}</span>
                <span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#B58A6A]">
                  Bientôt
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}