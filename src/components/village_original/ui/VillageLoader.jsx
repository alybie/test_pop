import { Image } from "@/components/ui/image";
import { PawPrint } from "lucide-react";
import { VILLAGE_ART } from "../entities/species";

export default function VillageLoader() {
  return (
    <div className="village-sky relative flex h-[100dvh] w-full items-center justify-center overflow-hidden">
      <div className="absolute inset-0 opacity-30 village-grain" />
      <div className="relative flex w-[78%] max-w-sm flex-col items-center">
        <div className="w-full overflow-hidden rounded-[2rem] border border-white/60 shadow-[0_30px_70px_-30px_rgba(140,80,50,0.55)]">
          <Image
            src={VILLAGE_ART}
            alt="Le village Pop'op au coucher du soleil"
            fittingType="fill"
            className="aspect-[9/16] w-full"
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-6 flex flex-col items-center gap-2 text-center">
          <h1
            className="font-display text-4xl leading-none tracking-tight text-[#FFF6E4]"
            style={{ WebkitTextStroke: "1.5px #E68C5E" }}
          >
            Pop&apos;op
          </h1>
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#7B4F32]/80">
            <PawPrint className="h-3 w-3" />
            Le village s&apos;éveille
          </p>
        </div>
      </div>
    </div>
  );
}