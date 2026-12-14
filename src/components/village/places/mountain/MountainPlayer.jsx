import ImmersivePlayer from "../immersive/ImmersivePlayer";
import { MOUNTAIN_BOUNDS, MOUNTAIN_OBSTACLES, MOUNTAIN_SPAWN } from "./mountainLayout";
import { mountainStore } from "./mountainStore";
import { useVillage } from "../../core/VillageContext";

export default function MountainPlayer({ groupRef }) {
  const { userSpecies } = useVillage();
  return (
    <ImmersivePlayer
      groupRef={groupRef}
      store={mountainStore}
      bounds={MOUNTAIN_BOUNDS}
      obstacles={MOUNTAIN_OBSTACLES}
      spawn={MOUNTAIN_SPAWN}
      species={userSpecies}
    />
  );
}