import { createImmersiveStore } from "../immersive/immersiveStore";

// État du prototype immersif de la forêt (voir immersive/immersiveStore).
export const forestStore = createImmersiveStore();

export const forestReset = forestStore.reset;