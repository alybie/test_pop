import ImmersiveDialogue from "../immersive/ImmersiveDialogue";
import { MOUNTAIN_DIALOGUE, MOUNTAIN_NPC } from "./mountainLayout";
import { mountainStore } from "./mountainStore";

export default function MountainDialogue() {
  return (
    <ImmersiveDialogue
      store={mountainStore}
      npc={MOUNTAIN_NPC}
      lines={MOUNTAIN_DIALOGUE}
      placeLabel="sur les hauteurs"
    />
  );
}