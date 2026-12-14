import ImmersivePlayer from "../immersive/ImmersivePlayer";
import { FOREST_BOUNDS, FOREST_OBSTACLES, FOREST_SPAWN } from "./forestLayout";
import { forestStore } from "./forestStore";
import { useVillage } from "../../core/VillageContext";

export default function ForestPlayer({ groupRef }) {
  const { userSpecies } = useVillage();
  return (
    <ImmersivePlayer
      groupRef={groupRef}
      store={forestStore}
      bounds={FOREST_BOUNDS}
      obstacles={FOREST_OBSTACLES}
      spawn={FOREST_SPAWN}
      species={userSpecies}
    />
  );
}