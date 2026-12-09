import { RoundedBox } from "@react-three/drei";

const BENCHES = [
  [6.6, 6.6],
  [-6.6, 6.6],
  [6.6, -6.6],
  [-6.6, -6.6],
];

const LAMP_ANGLES = [30, 150, 210, 330];
const LAMP_RADIUS = 11.6;

const BED_ANGLES = [45, 135, 225, 315];
const BED_RADIUS = 11.1;

const FLOWERS = [
  [-0.42, 0.2, "#FF8DA1"],
  [0.05, 0.42, "#FFD36E"],
  [0.42, 0.12, "#FF8DA1"],
  [0.28, -0.34, "#FFD36E"],
  [-0.18, -0.38, "#FF8DA1"],
  [-0.48, -0.16, "#FFD36E"],
  [0.0, -0.02, "#FFA8C4"],
];

function Bench({ position, rotation }) {
  return (
    <group position={[position[0], 0, position[1]]} rotation={[0, rotation, 0]}>
      <RoundedBox args={[2.0, 0.16, 0.62]} radius={0.07} smoothness={3} position={[0, 0.44, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#C98A5E" roughness={0.8} />
      </RoundedBox>
      <RoundedBox args={[2.0, 0.52, 0.14]} radius={0.06} smoothness={3} position={[0, 0.7, -0.26]} castShadow>
        <meshStandardMaterial color="#C98A5E" roughness={0.8} />
      </RoundedBox>
      {[-0.78, 0.78].map((x) => (
        <mesh key={x} position={[x, 0.21, 0]} castShadow>
          <boxGeometry args={[0.11, 0.42, 0.52]} />
          <meshStandardMaterial color="#8B6A55" roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

function Lamp({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.15, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.11, 2.3, 12]} />
        <meshStandardMaterial color="#8A6E5A" roughness={1} />
      </mesh>
      <mesh position={[0, 2.3, 0]}>
        <sphereGeometry args={[0.19, 18, 18]} />
        <meshStandardMaterial color="#FFD9A0" emissive="#FFB870" emissiveIntensity={2.4} />
      </mesh>
      <mesh position={[0, 2.48, 0]} castShadow>
        <coneGeometry args={[0.23, 0.2, 12]} />
        <meshStandardMaterial color="#8A6E5A" roughness={1} />
      </mesh>
      <pointLight position={[0, 2.3, 0]} intensity={4} distance={7} decay={2} color="#FFC48A" />
    </group>
  );
}

function FlowerBed({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.09, 0]} receiveShadow>
        <cylinderGeometry args={[0.86, 0.96, 0.18, 20]} />
        <meshStandardMaterial color="#C9A88A" roughness={1} />
      </mesh>
      {FLOWERS.map(([x, z, color]) => (
        <group key={`${x}-${z}`} position={[x, 0, z]}>
          <mesh position={[0, 0.24, 0]}>
            <sphereGeometry args={[0.16, 12, 10]} />
            <meshStandardMaterial color="#8DBE6A" roughness={1} />
          </mesh>
          <mesh position={[0, 0.36, 0]}>
            <sphereGeometry args={[0.1, 12, 10]} />
            <meshStandardMaterial color={color} roughness={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

const TREES = [
  { angle: 12, radius: 20.5, scale: 1.1 },
  { angle: 78, radius: 22, scale: 0.9 },
  { angle: 118, radius: 20, scale: 1.05 },
  { angle: 168, radius: 22.5, scale: 0.95 },
  { angle: 198, radius: 20.5, scale: 1.15 },
  { angle: 262, radius: 21.5, scale: 0.9 },
  { angle: 292, radius: 20, scale: 1 },
  { angle: 348, radius: 22, scale: 1.1 },
];

function Tree({ angle, radius, scale }) {
  const rad = (angle * Math.PI) / 180;
  const x = Math.cos(rad) * radius;
  const z = Math.sin(rad) * radius;

  return (
    <group position={[x, 0, z]} scale={scale}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.22, 1.8, 10]} />
        <meshStandardMaterial color="#9C7658" roughness={1} />
      </mesh>
      <mesh position={[0, 2.1, 0]} castShadow>
        <sphereGeometry args={[1.05, 18, 16]} />
        <meshStandardMaterial color="#8DBE6A" roughness={0.95} />
      </mesh>
      <mesh position={[0.5, 2.6, 0.25]} castShadow>
        <sphereGeometry args={[0.72, 16, 14]} />
        <meshStandardMaterial color="#9CCB77" roughness={0.95} />
      </mesh>
      <mesh position={[-0.45, 2.55, -0.2]} castShadow>
        <sphereGeometry args={[0.66, 16, 14]} />
        <meshStandardMaterial color="#7FB25F" roughness={0.95} />
      </mesh>
    </group>
  );
}

export default function TownSquareProps() {
  return (
    <group>
      {TREES.map((tree) => (
        <Tree key={tree.angle} {...tree} />
      ))}

      {BENCHES.map(([x, z]) => (
        <Bench key={`${x}-${z}`} position={[x, z]} rotation={Math.atan2(-x, -z)} />
      ))}

      {LAMP_ANGLES.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <Lamp
            key={angle}
            position={[Math.cos(rad) * LAMP_RADIUS, 0, Math.sin(rad) * LAMP_RADIUS]}
          />
        );
      })}

      {BED_ANGLES.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <FlowerBed
            key={angle}
            position={[Math.cos(rad) * BED_RADIUS, 0, Math.sin(rad) * BED_RADIUS]}
          />
        );
      })}
    </group>
  );
}