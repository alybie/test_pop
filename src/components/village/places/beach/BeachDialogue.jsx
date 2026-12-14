import ImmersiveDialogue from "../immersive/ImmersiveDialogue";
import { BEACH_DIALOGUE, BEACH_NPC } from "./beachLayout";
import { beachStore } from "./beachStore";

export default function BeachDialogue() {
  return (
    <ImmersiveDialogue
      store={beachStore}
      npc={BEACH_NPC}
      lines={BEACH_DIALOGUE}
      placeLabel="sur la plage"
    />
  );
}