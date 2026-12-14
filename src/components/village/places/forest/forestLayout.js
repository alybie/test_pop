// Prototype forêt : zone de jeu, obstacles, caméra et PNJ.
// Regroupé ici pour pouvoir ajuster ou retirer l'expérience facilement.

// Zone compacte : du ruisseau au sentier sud, dans la clairière et autour.
export const FOREST_BOUNDS = { cx: 0, cz: 3.9, rx: 6.2, rz: 5.3 };

export const FOREST_SPAWN = { x: 0.2, z: 8.2, rotation: Math.PI };

export const FOREST_CAMERA = { offset: [1.8, 4.2, 5.6], lookAt: [0, 1.0, 0] };

// Éléments du décor que le personnage ne doit pas traverser.
export const FOREST_OBSTACLES = [
  { x: 0, z: 0.6, r: 1.05 }, // feu de camp
  { x: 3.0, z: -0.2, r: 0.85 }, // tronc couché
  { x: -4.2, z: 4.6, r: 0.8 }, // sapin
  { x: 3.8, z: 1.8, r: 0.7 }, // arbre rond
  { x: -3.4, z: 2.6, r: 0.65 }, // arbre rond
  { x: -5.2, z: 1.2, r: 0.6 }, // buisson
  { x: 5.4, z: 3.4, r: 0.55 }, // buisson
  { x: -2.2, z: 3.4, r: 0.5 }, // buisson
  { x: -1.7, z: 1.0, r: 0.75 }, // Boo, le PNJ
];

export const FOREST_NPC = { x: -1.7, z: 1.0, name: "Boo", species: "fantome" };

export const FOREST_DIALOGUE = [
  "Chut… tu entends ? C'est le ruisseau qui chante sous le petit pont.",
  "J'ai compté les champignons ce matin : sept. Ils ont poussé cette nuit, pendant que tout le monde dormait.",
  "Reste près du feu un instant. La forêt est douce quand la lumière descend, je te promets.",
];