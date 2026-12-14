const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

const CAFE_ART =
  "https://media.db.com/images/public/6b1609902d441b2c6d0cbf33/8d60bf992c09d2b7be0e17e981543240_generated_image.png";
const BEACH_ART =
  "https://media.db.com/images/public/6b1609902d441b2c6d0cbf33/f6b2413e3c9a708f4dfb0c0486a2ab76_generated_image.png";
const FOREST_ART =
  "https://media.db.com/images/public/6b1609902d441b2c6d0cbf33/392ad96991938d387fb402513abf1ac8_generated_image.png";
const MOUNTAIN_ART =
  "https://media.db.com/images/public/6b1609902d441b2c6d0cbf33/89c6a853045fff36fcbd1f37b963a2b4_generated_image.png";

// Les chemins du village : position et orientation réelles sur la place centrale.
export const PATHS = [
  {
    key: "cafe",
    name: "Café",
    direction: "Chemin du Sud-Ouest",
    color: "#E0A878",
    position: [-7.87, 0, 4.78],
    rotation: -1.025,
  },
  {
    key: "plage",
    name: "Plage",
    direction: "Chemin de l'Est",
    color: "#7FC7D9",
    position: [8.08, 0, -4.41],
    rotation: 2.07,
  },
  {
    key: "foret",
    name: "Forêt",
    direction: "Chemin du Sud",
    color: "#8DBE6A",
    position: [0.45, 0, 9.19],
    rotation: 0.049,
  },
  {
    key: "montagne",
    name: "Montagne",
    direction: "Chemin du Nord-Ouest",
    color: "#9AA9C4",
    position: [-7.19, 0, -5.72],
    rotation: -2.243,
  },
];

export const PLACES = {
  cafe: {
    id: "cafe",
    name: "Le Café",
    emoji: "☕",
    tagline: "Chocolat chaud & viennoiseries",
    color: "#E0A878",
    art: CAFE_ART,
    description:
      "Trois tables rondes, un auvent rayé et l'odeur du chocolat chaud qui s'échappe dès que le soleil descend. C'est ici que les Pop'op viennent poser leurs pattes après une balade sur la place — et que les nouvelles du village circulent plus vite que le vent.",
    details: [
      { label: "Terrasse", value: "3 tables" },
      { label: "Ambiance", value: "Cacao" },
      { label: "Accès", value: "Sud-Ouest" },
    ],
  },
  plage: {
    id: "plage",
    name: "La Plage",
    emoji: "🏖️",
    tagline: "Sable tiède & petites vagues",
    color: "#7FC7D9",
    art: BEACH_ART,
    description:
      "Le sable garde la chaleur de l'heure dorée et l'eau vient mourir doucement sur la rive. On y plante deux parasols, on y étale une serviette, on y oublie l'heure. Les Pop'op y bâtissent des châteaux que la vague efface sans jamais les fâcher.",
    details: [
      { label: "Sable", value: "Tiède" },
      { label: "Vagues", value: "Douces" },
      { label: "Accès", value: "Est" },
    ],
  },
  foret: {
    id: "foret",
    name: "La Forêt",
    emoji: "🌲",
    tagline: "Clairière & champignons",
    color: "#8DBE6A",
    art: FOREST_ART,
    description:
      "Un sentier clair serpente entre les troncs jusqu'à une clairière ronde. Les champignons rouges y poussent en secret, un vieux tronc sert de banc et les feuilles filtrent la lumière en mille petits ronds dorés. On y parle à voix basse, sans savoir pourquoi.",
    details: [
      { label: "Clairière", value: "Ronde" },
      { label: "Champignons", value: "Rouges" },
      { label: "Accès", value: "Sud" },
    ],
  },
  montagne: {
    id: "montagne",
    name: "La Montagne",
    emoji: "🏔️",
    tagline: "Cascade & air frais",
    color: "#9AA9C4",
    art: MOUNTAIN_ART,
    description:
      "Les sommets arrondis gardent un peu de neige et la cascade tombe dans un lac minuscule. L'air y est plus frais d'un degré — juste assez pour remonter son écharpe et regarder le village briller en contrebas.",
    details: [
      { label: "Cascade", value: "Vive" },
      { label: "Lac", value: "Turquoise" },
      { label: "Accès", value: "Nord-Ouest" },
    ],
  },
};