import { createImmersiveStore } from "../immersive/immersiveStore";

// État du prototype immersif de la plage (voir immersive/immersiveStore).
export const beachStore = createImmersiveStore();

export const beachReset = beachStore.reset;