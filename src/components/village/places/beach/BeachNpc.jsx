import ImmersiveNpc from "../immersive/ImmersiveNpc";
import { BEACH_NPC } from "./beachLayout";
import { beachStore } from "./beachStore";

export default function BeachNpc({ playerRef }) {
  return <ImmersiveNpc playerRef={playerRef} npc={BEACH_NPC} store={beachStore} />;
}