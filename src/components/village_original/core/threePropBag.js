import * as THREE from "three";

/**
 * L'éditeur visuel de l'aperçu ajoute des attributs `data-*` sur chaque élément
 * JSX (data-source-location, data-dynamic-content, data-collection-item-id).
 * Dans la scène 3D, ces attributs arrivent sur les objets three.js comme des
 * props : react-three-fiber lit le tiret comme un chemin imbriqué et, sans
 * propriété `data`, écrit `objet.data = "src/…"`. Le deuxième attribut trouve
 * alors une chaîne là où il attend un objet et lève :
 *   R3F: Cannot set "data-dynamic-content"…
 *
 * On expose donc `data` sur tous les prototypes three.js comme un objet vide
 * neuf à chaque lecture : les attributs injectés sont absorbés dans un objet
 * jetable, sans jamais polluer l'objet ni casser la scène.
 */
function absorbData(ctor) {
  const proto = ctor && ctor.prototype;
  if (!proto || typeof proto !== "object") return;
  try {
    Object.defineProperty(proto, "data", {
      get: () => ({}),
      set: () => {},
      configurable: true,
    });
  } catch {
    /* prototype non extensible : sans effet, on l'ignore */
  }
}

for (const value of Object.values(THREE)) {
  if (typeof value === "function") absorbData(value);
}