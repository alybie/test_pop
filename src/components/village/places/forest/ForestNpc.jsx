import ImmersiveNpc from "../immersive/ImmersiveNpc";
import { FOREST_NPC } from "./forestLayout";
import { forestStore } from "./forestStore";

export default function ForestNpc({ playerRef }) {
  return <ImmersiveNpc playerRef={playerRef} npc={FOREST_NPC} store={forestStore} />;
}