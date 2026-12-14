import { RoundedBox } from "@react-three/drei";

function Pine({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.18, 1.2, 8]} />
        <meshStandardMaterial color="#9C7658" roughness={1} />
      </mesh>
      <mesh position={[0, 1.5, 0]} castShadow>
        <coneGeometry args={[1.0, 1.6, 9]} />
        <meshStandardMaterial color="#5E8F53" roughness={1} />
      </mesh>
      <mesh position={[0, 2.3, 0]} castShadow>
        <coneGeometry args={[0.72, 1.3, 9]} />
        <meshStandardMaterial color="#6EA05F" roughness={1} />
      </mesh>
    </group>
  );
}

export default function ForestBuilding() {
  return (
    <group>
      {/* Sentier de terre */}
      <RoundedBox args={[2.4, 0.1, 4.4]} radius={0.05} smoothness={2} position={[0, 0.05, 0.6]} receiveShadow>
        <meshStandardMaterial color="#C9A87E" roughness={1} />
      </RoundedBox>

      {/* Poteaux */}
      {[-2.1, 2.1].map((x) => (
        <mesh key={x} position={[x, 1.5, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.26, 3.0, 10]} />
          <meshStandardMaterial color="#9C7658" roughness={1} />
        </mesh>
      ))}

      {/* Linteau */}
      <RoundedBox args={[5.2, 0.34, 0.42]} radius={0.08} smoothness={2} position={[0, 3.1, 0]} castShadow>
        <meshStandardMaterial color="#8A6E5A" roughness={1} />
      </RoundedBox>

      {/* Enseigne suspendue */}
      <mesh position={[-1.4, 2.72, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.34, 6]} />
        <meshStandardMaterial color="#6E5645" roughness={1} />
      </mesh>
      <mesh position={[1.4, 2.72, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.34, 6]} />
        <meshStandardMaterial color="#6E5645" roughness={1} />
      </mesh>
      <RoundedBox args={[3.0, 0.8, 0.12]} radius={0.08} smoothness={2} position={[0, 2.15, 0]} castShadow>
        <meshStandardMaterial color="#8DBE6A" roughness={0.8} />
      </RoundedBox>

      {/* Pins de chaque côté */}
      <Pine position={[-3.5, 0, -0.8]} scale={0.95} />
      <Pine position={[3.6, 0, -1.0]} scale={1.1} />
      <Pine position={[3.0, 0, 1.6]} scale={0.7} />

      {/* Buissons */}
      {[
        [-2.9, 0.3, 1.5],
        [2.6, 0.26, 2.0],
        [-3.4, 0.24, -2.2],
      ].map((position, index) => (
        <mesh key={index} position={position} castShadow>
          <sphereGeometry args={[0.5, 12, 10]} />
          <meshStandardMaterial color="#7FB25F" roughness={1} />
        </mesh>
      ))}

      {/* Lanterne */}
      <mesh position={[0, 2.6, 0]}>
        <sphereGeometry args={[0.16, 14, 14]} />
        <meshStandardMaterial color="#FFD9A0" emissive="#FFB870" emissiveIntensity={2.2} />
      </mesh>
      <pointLight position={[0, 2.6, 0]} intensity={4} distance={7} decay={2} color="#FFC48A" />
    </group>
  );
}