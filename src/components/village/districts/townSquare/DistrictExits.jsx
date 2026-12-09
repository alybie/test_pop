import { RoundedBox } from "@react-three/drei";

const EXITS = [
  { key: "south", position: [0, 0, 16.4], rotation: 0, color: "#8DBE6A" },
  { key: "west", position: [-16.4, 0, 1.6], rotation: Math.PI / 2, color: "#F0B36A" },
  { key: "east", position: [16.4, 0, 1.6], rotation: -Math.PI / 2, color: "#7FC7D9" },
];

export default function DistrictExits() {
  return (
    <group>
      {EXITS.map((exit) => (
        <group key={exit.key} position={exit.position} rotation={[0, exit.rotation, 0]}>
          <RoundedBox args={[3.9, 0.18, 8]} radius={0.08} smoothness={2} position={[0, -0.05, 0]} receiveShadow>
            <meshStandardMaterial color="#E4CFAF" roughness={1} />
          </RoundedBox>

          <group position={[2.4, 0, 2.4]}>
            <mesh position={[0, 0.75, 0]} castShadow>
              <cylinderGeometry args={[0.07, 0.08, 1.5, 8]} />
              <meshStandardMaterial color="#9C7658" roughness={1} />
            </mesh>
            <RoundedBox args={[1.15, 0.44, 0.09]} radius={0.035} smoothness={2} position={[0, 1.4, 0]} castShadow>
              <meshStandardMaterial color={exit.color} roughness={0.7} />
            </RoundedBox>
            <mesh position={[0, 1.62, 0]} rotation={[0, 0, -0.5]}>
              <coneGeometry args={[0.16, 0.3, 3]} />
              <meshStandardMaterial color={exit.color} side={2} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}