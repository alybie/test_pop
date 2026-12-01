
import felin from "@/assets/felin.png";
import robot from "@/assets/robot.png";
import dragon from "@/assets/dragon.png";
import fantome from "@/assets/fantome.png";
import type { Species } from "@/lib/popop-config";

export const SPECIES: Record<Species, { label: string; img: string; hint: string; idle: string }> = {
  felin: { label: "Félin", img: felin, hint: "De petites oreilles dépassent…", idle: "anim-idle" },
  robot: { label: "Robot", img: robot, hint: "Une antenne clignote doucement…", idle: "anim-idle" },
  dragon: { label: "Dragon", img: dragon, hint: "De minuscules cornes et écailles…", idle: "anim-idle" },
  fantome: { label: "Fantôme", img: fantome, hint: "Une brume lumineuse l'entoure…", idle: "anim-float" },
};

export const SPECIES_ORDER: Species[] = ["felin", "robot", "dragon", "fantome"];
