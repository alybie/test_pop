// Prototype montagne : zone de jeu, obstacles, caméra et PNJ.

export const MOUNTAIN_BOUNDS = { cx: 0, cz: 2.0, rx: 7.0, rz: 6.0 };

export const MOUNTAIN_SPAWN = { x: -2.6, z: 4.2, rotation: -0.2 };

export const MOUNTAIN_CAMERA = { offset: [2.2, 4.8, 6.5], lookAt: [0, 1.2, 0] };

// Éléments du décor que le personnage ne doit pas traverser.
export const MOUNTAIN_OBSTACLES = [
  { x: -3.2, z: -1.2, r: 1.3 },  // cascade / bassin
  { x: -2.6, z: 3.4, r: 1.5 },   // passerelle
  { x: 5.0, z: -2.2, r: 0.8 },   // cairn
  { x: -6.2, z: 3.0, r: 0.9 },   // rocher
  { x: 4.6, z: 1.4, r: 0.65 },   // rocher
  { x: 7.2, z: 4.6, r: 0.8 },    // rocher
  { x: -9.6, z: -1.4, r: 0.7 },  // rocher
  { x: 1.4, z: 5.8, r: 0.5 },    // rocher
  { x: -4.2, z: 5.6, r: 0.6 },   // fleurs alpines
  { x: 3.8, z: 5.2, r: 0.6 },    // fleurs alpines
];

export const MOUNTAIN_NPC = { x: -2.6, z: 1.2, name: "Pico", species: "dragon" };

export const MOUNTAIN_DIALOGUE = [
  "Bienvenue sur les hauteurs ! L'air est pur, non ?",
  "D'ici, on voit la place centrale, la forêt... même la plage par temps clair.",
  "La cascade chante depuis cent ans. Elle a vu passer bien des générations de Pop'op.",
  "Si tu suis le sentier vers l'est, tu trouveras le plus vieux pin du village.",
  "Prends garde aux rochers glissants près de l'eau. Pico veille sur les marcheurs.",
];