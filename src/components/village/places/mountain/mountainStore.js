import { createImmersiveStore } from "../immersive/immersiveStore";

export const mountainStore = createImmersiveStore();

export const mountainReset = mountainStore.reset;