import ImmersivePlayer from "../immersive/ImmersivePlayer";
import { CAFE_BOUNDS, CAFE_OBSTACLES, CAFE_SPAWN } from "./cafeLayout";
import { cafeStore } from "./cafeStore";
import { useVillage } from "../../core/VillageContext";

export default function CafePlayer({ groupRef }) {
  const { userSpecies } = useVillage();
  return (
    <ImmersivePlayer
      groupRef={groupRef}
      store={cafeStore}
      bounds={CAFE_BOUNDS}
      obstacles={CAFE_OBSTACLES}
      spawn={CAFE_SPAWN}
      species={userSpecies}
    />
  );
}