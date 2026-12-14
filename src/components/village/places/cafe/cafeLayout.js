// Prototype café : zone de jeu, obstacles, caméra et PNJ.

export const CAFE_BOUNDS = { cx: 0, cz: 1.0, rx: 4.2, rz: 3.8 };

export const CAFE_SPAWN = { x: 0, z: 4.8, rotation: Math.PI };

export const CAFE_CAMERA = { offset: [1.5, 3.8, 5.2], lookAt: [0, 1.0, 0] };

// Éléments du décor que le personnage ne doit pas traverser.
export const CAFE_OBSTACLES = [
  { x: -2.7, z: 3.4, r: 0.75 }, // table terrasse
  { x: 0, z: 4.1, r: 0.75 },    // table terrasse
  { x: 2.7, z: 3.4, r: 0.75 },  // table terrasse
  { x: -2.5, z: -0.7, r: 0.75 }, // table intérieur
  { x: 2.5, z: -0.7, r: 0.75 },  // table intérieur
  { x: 0, z: -3.1, r: 1.2 },     // comptoir
  { x: 0, z: -1.9, r: 0.6 },     // tapis
  { x: -1.7, z: -3.1, r: 0.4 },  // machine à café
];

export const CAFE_NPC = { x: -2.5, z: -3.6, name: "Monsieur Léonce", species: "robot" };

export const CAFE_DIALOGUE = [
  "Ah, un visage connu ! Installe-toi, je viens de faire chauffer l'eau.",
  "Ce matin, Bolt a réparé la machine à vapeur. Elle ronronne comme un chaton maintenant.",
  "Tu savais ? La recette du sirop d'érable vient du grand-père de Mimi. Un secret de famille !",
  "Prends ton temps. Ici, le temps s'arrête quand on savoure.",
];