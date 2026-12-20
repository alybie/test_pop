import { ArrowLeft } from "lucide-react";

interface MiniGameBackButtonProps {
  onBack: () => void;
  className?: string;
}

export default function MiniGameBackButton({ onBack, className = "" }: MiniGameBackButtonProps) {
  return (
    <button
      type="button"
      onClick={onBack}
      className={`flex shrink-0 items-center gap-1.5 rounded-xl border-2 border-white/80 bg-white/90 px-3 py-1.5 text-sm font-bold text-[#14505a] shadow-[0_2px_8px_-2px_rgba(20,80,90,0.3)] backdrop-blur-sm transition hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f9aa3] focus-visible:ring-offset-2 ${className}`}
      aria-label="Retour aux mini-jeux"
    >
      <ArrowLeft className="h-4 w-4 shrink-0" />
      <span className="hidden sm:inline">Tous les mini-jeux</span>
    </button>
  );
}