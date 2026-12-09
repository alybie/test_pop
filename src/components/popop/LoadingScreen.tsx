import accueil from "@/assets/accueil_pop.png";

export function LoadingScreen({ message = "Chargement…" }: { message?: string }) {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-muted">
      <img
        src={accueil}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="relative z-10 flex flex-col items-center gap-3 text-center">
        <h1 className="font-display text-4xl font-extrabold text-primary drop-shadow-[0_3px_0_var(--card)]">
          Pop'Op
        </h1>
        <p className="font-sans text-sm text-muted-foreground">{message}</p>
      </div>
    </div>
  );
}