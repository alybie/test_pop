import { createImmersiveStore } from "../immersive/immersiveStore";

export const cafeStore = createImmersiveStore();

export const cafeReset = cafeStore.reset;