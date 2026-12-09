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
 * On expose donc `data` uniquement sur le prototype d'`Object3D` (base de
 * tous les objets de scène : meshes, groupes, lumières, caméras) comme un
 * objet vide neuf à chaque lecture : les attributs injectés sont absorbés
 * dans un objet jetable, sans jamais polluer l'objet ni casser la scène.
 *
 * Ne pas appliquer ce patch aux autres classes three.js : certaines
 * possèdent une vraie propriété d'instance `data` (p. ex. `Source.data`,
 * qui porte l'image d'une texture). Un setter no-op sur leur prototype
 * intercepte l'assignation du constructeur et neutralise ces données.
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

absorbData(THREE.Object3D);