import ImmersivePlayer from "../immersive/ImmersivePlayer";
import { BEACH_BOUNDS, BEACH_OBSTACLES, BEACH_SPAWN } from "./beachLayout";
import { beachStore } from "./beachStore";
import { useVillage } from "../../core/VillageContext";

export default function BeachPlayer({ groupRef }) {
  const { userSpecies } = useVillage();
  return (
    <ImmersivePlayer
      groupRef={groupRef}
      store={beachStore}
      bounds={BEACH_BOUNDS}
      obstacles={BEACH_OBSTACLES}
      spawn={BEACH_SPAWN}
      species={userSpecies}
    />
  );
}