import felinImg from "@/assets/felin.png";
import robotImg from "@/assets/robot.png";
import robotGlb from "@/assets/3D/robot.glb?url";
import dragonImg from "@/assets/dragon.png";
import fantomeImg from "@/assets/fantome.png";
import fantomeGlb from "@/assets/3D/fantome.glb?url";
import felinGlb from "@/assets/3D/felin.glb?url";
import dragonGlb from "@/assets/3D/dragon.glb?url";
import crocMouGlb from "@/assets/3D/croc_mou.glb?url";
import chibiReaperGlb from "@/assets/3D/chibi-reaper.glb?url";

export const VILLAGE_ART = "https://media.db.com/images/public/user_6a7cd349cbba6e7198aaa0a7/6968e7e27bfe68693e341627b3d8a8e4_accueil_pop.png";

export const SPECIES = {
  felin: {
    id: "felin",
    name: "Félin",
    tagline: "Doux rêveur",
    color: "#C8B4E8",
    accent: "#FFF8E7",
    modelUrl: felinGlb,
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
    modelUrl: robotGlb,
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
    modelUrl: dragonGlb,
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
    modelUrl: fantomeGlb,
    avatar: fantomeImg,
    description:
      "Adore faire de petites peurs gentilles, puis s'excuser avec des fleurs des massifs.",
  },

  croc_mou: {
    id: "croc_mou",
    name: "Croc'Mou",
    tagline: "Visiteur curieux",
    color: "#A8D5BA",
    accent: "#F0E6D2",
    modelUrl: crocMouGlb,
    avatar: null,
    description: "Un visiteur temporaire qui explore la place avec curiosité.",
  },

  chibi_reaper: {
    id: "chibi_reaper",
    name: "Chibi Reaper",
    tagline: "Ombre discrète",
    color: "#D4C4E8",
    accent: "#F5F0FA",
    modelUrl: chibiReaperGlb,
    avatar: null,
    description: "Une silhouette menue qui observe la vie du village en silence.",
  },
};