import type { Species } from "@/lib/popop-config";

const FILL: Record<Species, [string, string]> = {
  felin: ["oklch(0.93 0.05 60)", "oklch(0.82 0.09 40)"],
  robot: ["oklch(0.93 0.03 220)", "oklch(0.8 0.1 210)"],
  dragon: ["oklch(0.9 0.07 300)", "oklch(0.78 0.12 300)"],
  fantome: ["oklch(0.96 0.02 180)", "oklch(0.88 0.06 170)"],
};

/** Œuf avec indices visuels par espèce (M0.3). cracks : 0 à 3. */
export function Egg({ species, cracks = 0, className = "" }: { species: Species; cracks?: number; className?: string }) {
  const [a, b] = FILL[species];
  const id = `egg-${species}`;
  return (
    <svg viewBox="0 0 120 150" className={className} aria-hidden>
      <defs>
        <radialGradient id={id} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="white" />
          <stop offset="35%" stopColor={a} />
          <stop offset="100%" stopColor={b} />
        </radialGradient>
      </defs>
      {species === "fantome" && <ellipse cx="60" cy="85" rx="55" ry="62" fill="oklch(0.95 0.05 180 / 0.5)" />}
      {species === "felin" && (
        <g fill={b} stroke="oklch(0.6 0.08 40)" strokeWidth="2">
          <path d="M28 52 L32 22 L52 40 Z" />
          <path d="M92 52 L88 22 L68 40 Z" />
        </g>
      )}
      {species === "robot" && (
        <g>
          <line x1="60" y1="22" x2="60" y2="6" stroke="oklch(0.5 0.03 240)" strokeWidth="3" />
          <circle cx="60" cy="6" r="5" fill="oklch(0.85 0.13 200)" className="anim-idle" />
        </g>
      )}
      {species === "dragon" && (
        <g fill="oklch(0.95 0.05 80)" stroke="oklch(0.6 0.08 60)" strokeWidth="2">
          <path d="M40 38 L44 14 L54 32 Z" />
          <path d="M80 38 L76 14 L66 32 Z" />
        </g>
      )}
      <path d="M60 18 C 95 18, 112 80, 108 102 C 104 132, 82 146, 60 146 C 38 146, 16 132, 12 102 C 8 80, 25 18, 60 18 Z" fill={`url(#${id})`} stroke="oklch(0.55 0.08 300)" strokeWidth="3" />
      {species === "robot" && (
        <g fill="none" stroke="oklch(0.55 0.06 230)" strokeWidth="2">
          <path d="M20 100 H 100" strokeDasharray="4 4" />
          <circle cx="40" cy="80" r="4" /><circle cx="80" cy="80" r="4" />
        </g>
      )}
      {species === "dragon" && (
        <g fill="oklch(0.72 0.14 300)">
          <path d="M35 90 q6 -8 12 0 q-6 6 -12 0" /><path d="M60 110 q6 -8 12 0 q-6 6 -12 0" /><path d="M75 75 q6 -8 12 0 q-6 6 -12 0" />
        </g>
      )}
      {species === "felin" && (
        <g fill="oklch(0.75 0.1 40)"><circle cx="45" cy="100" r="6" /><circle cx="75" cy="88" r="5" /><circle cx="62" cy="120" r="4" /></g>
      )}
      {species === "fantome" && <circle cx="60" cy="85" r="18" fill="white" opacity="0.6" />}
      <g fill="none" stroke="oklch(0.4 0.08 300)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {cracks >= 1 && <path d="M30 70 L42 78 L36 88 L50 94" />}
        {cracks >= 2 && <path d="M90 66 L80 76 L88 86 L74 96" />}
        {cracks >= 3 && <path d="M50 94 L62 84 L74 96" />}
      </g>
    </svg>
  );
}
