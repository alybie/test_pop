import ImmersiveNpc from "../immersive/ImmersiveNpc";
import { MOUNTAIN_NPC } from "./mountainLayout";
import { mountainStore } from "./mountainStore";

export default function MountainNpc({ playerRef }) {
  return <ImmersiveNpc playerRef={playerRef} npc={MOUNTAIN_NPC} store={mountainStore} />;
}