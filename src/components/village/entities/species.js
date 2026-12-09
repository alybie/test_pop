import felinImg from "@/assets/felin.png";
import robotImg from "@/assets/robot.png";
import robotGlb from "@/assets/3D/robot.glb?url";
import dragonImg from "@/assets/dragon.png";
import fantomeImg from "@/assets/fantome.png";

export const VILLAGE_ART = null; // Absent du ZIP Base44 — solution neutre prévue

export const SPECIES = {
  felin: {
    id: "felin",
    name: "Félin",
    tagline: "Doux rêveur",
    color: "#C8B4E8",
    accent: "#FFF8E7",
    modelUrl: "/models/felin.glb",
    avatar: felinImg,
    description:
      "Aime les coins de soleil, les siestes près de la fontaine et les caresses derrière l'oreille.",
  },
  robot: {
    id: "robot",
    name: "Robot",
    tagline: "Petit bricoleur",
    color: "#F5E6D3",
    accent: "#7DE1F4",
    modelUrl: null, // null temporaire pour test d'isolation du GLB robot
    avatar: robotImg,
    description:
      "Répare les lanternes du village et clignote de joie quand la place s'illumine.",
  },
  dragon: {
    id: "dragon",
    name: "Dragon",
    tagline: "Cœur de guimauve",
    color: "#C4A1E2",
    accent: "#F9E4C5",
    modelUrl: "/models/dragon.glb",
    avatar: dragonImg,
    description:
      "Rêve de survoler les toits de chaume mais préfère les siestes au pied de l'Hôtel de Ville.",
  },
  fantome: {
    id: "fantome",
    name: "Fantôme",
    tagline: "Farceur timide",
    color: "#F5FFFA",
    accent: "#A8E6E2",
    modelUrl: "/models/fantome.glb",
    avatar: fantomeImg,
    description:
      "Adore faire de petites peurs gentilles, puis s'excuser avec des fleurs des massifs.",
  },
};