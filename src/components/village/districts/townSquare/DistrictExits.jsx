import { RoundedBox } from "@react-three/drei";
import { useVillage } from "../../core/VillageContext";
import { PATHS, PLACES } from "../../places/places";

// Chaque chemin relie la place au bâtiment d'accès de son lieu.
export default function DistrictExits() {
  const { travelTo } = useVillage();

  return (
    <group>
      {PATHS.map((path) => (
        <group key={path.key} position={path.position} rotation={[0, path.rotation, 0]}>
          <group
            onClick={(event) => {
              event.stopPropagation();
              travelTo(path.key, PLACES[path.key]);
            }}
            onPointerOver={() => {
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "auto";
            }}
          >
            <RoundedBox args={[2.8, 0.16, 5.6]} radius={0.06} smoothness={2} position={[0, -0.04, 0]} receiveShadow>
              <meshStandardMaterial color="#E4CFAF" roughness={1} />
            </RoundedBox>

            <group position={[2.0, 0, -1.8]}>
              <mesh position={[0, 0.75, 0]} castShadow>
                <cylinderGeometry args={[0.07, 0.08, 1.5, 8]} />
                <meshStandardMaterial color="#9C7658" roughness={1} />
              </mesh>
              <RoundedBox args={[1.15, 0.44, 0.09]} radius={0.035} smoothness={2} position={[0, 1.4, 0]} castShadow>
                <meshStandardMaterial color={path.color} roughness={0.7} />
              </RoundedBox>
              <mesh position={[0, 1.62, 0]} rotation={[0, 0, -0.5]}>
                <coneGeometry args={[0.16, 0.3, 3]} />
                <meshStandardMaterial color={path.color} side={2} />
              </mesh>
            </group>
          </group>
        </group>
      ))}
    </group>
  );
}