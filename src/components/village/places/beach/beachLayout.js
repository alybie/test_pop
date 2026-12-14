// Prototype plage : zone de jeu, obstacles et PNJ.
// Tout est regroupé ici pour pouvoir ajuster ou retirer l'expérience facilement.

export const BEACH_BOUNDS = { cx: 0, cz: 3.2, rx: 8.2, rz: 5.0 };

export const BEACH_SPAWN = { x: 0, z: 5.6, rotation: Math.PI };

// Éléments du décor validé que le personnage ne doit pas traverser.
export const BEACH_OBSTACLES = [
  { x: -4.4, z: 2.6, r: 0.8 }, // parasol
  { x: 1.6, z: 4.6, r: 0.8 }, // parasol
  { x: 5.6, z: 0.8, r: 0.8 }, // parasol
  { x: 8.4, z: 2.4, r: 1.0 }, // rocher
  { x: 7.6, z: -1.6, r: 1.3 }, // chaise de surveillance
  { x: 3.6, z: -0.6, r: 0.8 }, // Coco, le PNJ
];

export const BEACH_NPC = { x: 3.6, z: -0.6, name: "Coco", species: "dragon" };

export const BEACH_DIALOGUE = [
  "Ohé ! Tu tombes bien, Mimi. La mer est d'un calme… on dirait de la soie.",
  "Regarde ce que j'ai trouvé : un coquillage tout rond avec une petite pointe. On dirait la fontaine du village !",
  "Reste un peu si tu veux. Le sable est encore tiède et la marée descend tout doucement.",
];