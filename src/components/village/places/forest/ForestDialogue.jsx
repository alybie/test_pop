import ImmersiveDialogue from "../immersive/ImmersiveDialogue";
import { FOREST_DIALOGUE, FOREST_NPC } from "./forestLayout";
import { forestStore } from "./forestStore";

export default function ForestDialogue() {
  return (
    <ImmersiveDialogue
      store={forestStore}
      npc={FOREST_NPC}
      lines={FOREST_DIALOGUE}
      placeLabel="dans la clairière"
    />
  );
}