import { useVillage } from "../../../core/VillageContext";
import { PLACES } from "../../../places/places";
import BeachBuilding from "./BeachBuilding";
import CafeBuilding from "./CafeBuilding";
import ForestBuilding from "./ForestBuilding";
import MountainBuilding from "./MountainBuilding";

// Les quatre bâtiments d'accès, posés au bout de leur chemin et tournés vers la place.
const ACCESS = [
  { key: "cafe", position: [-11.2, 0, 6.8], Building: CafeBuilding },
  { key: "plage", position: [11.4, 0, -6.2], Building: BeachBuilding },
  { key: "foret", position: [0.6, 0, 12.2], Building: ForestBuilding },
  { key: "montagne", position: [-10.6, 0, -8.4], Building: MountainBuilding },
];

export default function AccessBuildings() {
  const { travelTo } = useVillage();

  return (
    <group>
      {ACCESS.map(({ key, position, Building }) => (
        <group
          key={key}
          position={position}
          rotation={[0, Math.atan2(-position[0], -position[2]), 0]}
          onClick={(event) => {
            event.stopPropagation();
            travelTo(key, PLACES[key]);
          }}
          onPointerOver={() => {
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "auto";
          }}
        >
          <Building />
        </group>
      ))}
    </group>
  );
}