import { RoundedBox } from "@react-three/drei";

export default function MountainBuilding() {
  return (
    <group>
      {/* Seuil de pierre */}
      <RoundedBox args={[5.4, 0.22, 3.6]} radius={0.08} smoothness={2} position={[0, 0.11, 0.4]} receiveShadow>
        <meshStandardMaterial color="#B9B6AE" roughness={1} />
      </RoundedBox>

      {/* Piliers rocheux */}
      {[-2.15, 2.15].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
            <coneGeometry args={[0.85, 2.7, 6]} />
            <meshStandardMaterial color="#A9B6CA" roughness={1} flatShading />
          </mesh>
          <mesh position={[0, 0.35, 0.1]} scale={[1, 0.55, 1]} castShadow>
            <icosahedronGeometry args={[0.85, 0]} />
            <meshStandardMaterial color="#B8C4D6" roughness={1} flatShading />
          </mesh>
        </group>
      ))}

      {/* Linteau */}
      <RoundedBox args={[5.0, 0.4, 0.9]} radius={0.08} smoothness={2} position={[0, 2.8, 0]} castShadow>
        <meshStandardMaterial color="#9AA9C4" roughness={1} />
      </RoundedBox>

      {/* Petit sommet enneigé sur le linteau */}
      <mesh position={[0, 3.35, 0]} castShadow>
        <coneGeometry args={[0.85, 1.1, 5]} />
        <meshStandardMaterial color="#B8C4D6" roughness={1} flatShading />
      </mesh>
      <mesh position={[0, 3.72, 0]} castShadow>
        <coneGeometry args={[0.34, 0.42, 5]} />
        <meshStandardMaterial color="#F6FAFF" roughness={0.85} />
      </mesh>

      {/* Cascade miniature */}
      <mesh position={[0, 1.45, 0.52]}>
        <boxGeometry args={[0.42, 1.9, 0.08]} />
        <meshStandardMaterial color="#CFEFF7" emissive="#8FD3E8" emissiveIntensity={0.45} roughness={0.3} />
      </mesh>

      {/* Rochers et sapins */}
      {[
        [-3.3, 0.26, 1.4, 0.7],
        [3.4, 0.22, 1.6, 0.55],
      ].map(([x, y, z, scale], index) => (
        <mesh key={index} position={[x, y, z]} scale={scale} castShadow>
          <icosahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial color="#B9B6AE" roughness={1} flatShading />
        </mesh>
      ))}

      {[
        [-3.6, 0, -1.2, 0.85],
        [3.7, 0, -1.4, 1.0],
      ].map(([x, y, z, scale], index) => (
        <group key={index} position={[x, y, z]} scale={scale}>
          <mesh position={[0, 0.5, 0]} castShadow>
            <cylinderGeometry args={[0.12, 0.16, 1.0, 8]} />
            <meshStandardMaterial color="#8A6E5A" roughness={1} />
          </mesh>
          <mesh position={[0, 1.3, 0]} castShadow>
            <coneGeometry args={[0.85, 1.5, 9]} />
            <meshStandardMaterial color="#4F7A52" roughness={1} />
          </mesh>
          <mesh position={[0, 2.0, 0]} castShadow>
            <coneGeometry args={[0.6, 1.1, 9]} />
            <meshStandardMaterial color="#5C8A5C" roughness={1} />
          </mesh>
        </group>
      ))}

      <pointLight position={[0, 1.8, 1.6]} intensity={4} distance={7} decay={2} color="#DCE8FF" />
    </group>
  );
}