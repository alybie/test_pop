import ImmersiveDialogue from "../immersive/ImmersiveDialogue";
import { CAFE_DIALOGUE, CAFE_NPC } from "./cafeLayout";
import { cafeStore } from "./cafeStore";

export default function CafeDialogue() {
  return (
    <ImmersiveDialogue
      store={cafeStore}
      npc={CAFE_NPC}
      lines={CAFE_DIALOGUE}
      placeLabel="au café"
    />
  );
}