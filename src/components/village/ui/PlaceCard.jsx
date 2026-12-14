import { Compass, Home, X } from "lucide-react";
import { useVillage } from "../core/VillageContext";
import { PATHS, PLACES } from "../places/places";

export default function PlaceCard({ place, onClose }) {
  const { travelTo, goToSquare } = useVillage();

  return (
    <div
      className="pointer-events-auto fixed inset-0 z-20 flex items-end justify-center bg-[#5B3B2A]/35 p-3 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-[1.75rem] border border-white/70 bg-[#FFF8EC] shadow-[0_30px_80px_-30px_rgba(80,45,25,0.8)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative h-36 w-full">
          <img
            src={place.art}
            alt={place.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FFF8EC] via-[#FFF8EC]/10 to-transparent" />
          <span
            className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-lg shadow-sm backdrop-blur"
            aria-hidden="true"
          >
            {place.emoji}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-[#8B5E3C] shadow-sm backdrop-blur transition hover:bg-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-5 pb-5">
          <h2 className="font-display text-2xl leading-none text-[#7B4F32]">{place.name}</h2>
          <p className="mt-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#B58A6A]">
            <Compass className="h-3 w-3" />
            {place.tagline}
          </p>

          <p className="mt-3 text-[13.5px] leading-relaxed text-[#8B6A55]">{place.description}</p>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {place.details.map((detail) => (
              <div
                key={detail.label}
                className="rounded-2xl border border-[#F0E0C8] bg-white/70 px-2 py-2.5 text-center"
              >
                <p className="font-display text-[15px] leading-none text-[#7B4F32]">{detail.value}</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[#B58A6A]">
                  {detail.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.22em] text-[#B58A6A]">
            Les chemins du village
          </p>
          <ul className="mt-2 space-y-1.5">
            {PATHS.map((path) => {
              const here = path.key === place.id;
              const row = (
                <>
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: path.color }}
                  />
                  <span className="flex-1 text-[13px] font-semibold text-[#7B4F32]">{path.name}</span>
                  <span className="text-[11px] text-[#B58A6A]">{path.direction}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                      here ? "bg-[#E68C5E] text-white" : "bg-white text-[#B58A6A]"
                    }`}
                  >
                    {here ? "Vous y êtes" : "Visiter"}
                  </span>
                </>
              );

              return (
                <li key={path.key}>
                  {here ? (
                    <div className="flex items-center gap-2.5 rounded-2xl bg-[#FBF0DE] px-3 py-2">{row}</div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => travelTo(path.key, PLACES[path.key])}
                      className="flex w-full items-center gap-2.5 rounded-2xl bg-[#FBF0DE] px-3 py-2 text-left transition hover:bg-[#F6E7D2]"
                    >
                      {row}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={goToSquare}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#7B4F32] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFF6E4] transition hover:bg-[#6A4229]"
          >
            <Home className="h-4 w-4" />
            Retour à la place centrale
          </button>
        </div>
      </div>
    </div>
  );
}