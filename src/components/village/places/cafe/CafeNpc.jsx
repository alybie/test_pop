import ImmersiveNpc from "../immersive/ImmersiveNpc";
import { CAFE_NPC } from "./cafeLayout";
import { cafeStore } from "./cafeStore";

export default function CafeNpc({ playerRef }) {
  return <ImmersiveNpc playerRef={playerRef} npc={CAFE_NPC} store={cafeStore} />;
}