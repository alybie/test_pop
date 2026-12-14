import { RoundedBox } from "@react-three/drei";

const PINES = [
  [-6.4, -1.6, 1.25],
  [-4.2, 4.6, 0.95],
  [-7.8, 3.2, 1.1],
  [6.6, -2.4, 1.15],
  [4.6, 5.4, 0.9],
  [8.2, 2.2, 1.2],
  [0.8, -6.6, 1.05],
  [-2.6, -5.4, 0.9],
  [3.2, -6.2, 1.0],
  [-9.4, -3.6, 1.05],
  [9.4, -1.2, 0.95],
];

const ROUND_TREES = [
  [-3.4, 2.6, 0.85],
  [3.8, 1.8, 0.8],
  [-1.2, -5.2, 0.75],
  [5.8, -4.4, 0.85],
];

const BUSHES = [
  [-5.2, 1.2, 0.55],
  [5.4, 3.4, 0.5],
  [-2.2, 3.4, 0.45],
  [2.8, -2.6, 0.5],
  [-8.6, 0.4, 0.6],
  [7.4, -3.8, 0.55],
  [-1.6, -2.0, 0.42],
  [3.6, 4.0, 0.48],
];

const MUSHROOMS = [
  [-2.4, 1.6],
  [2.2, 1.2],
  [1.2, 3.0],
  [-3.0, 3.2],
  [0.4, -1.4],
];

function Pine({ position, scale }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.17, 0.24, 1.6, 8]} />
        <meshStandardMaterial color="#9C7658" roughness={1} />
      </mesh>
      <mesh position={[0, 1.9, 0]} castShadow>
        <coneGeometry args={[1.2, 1.6, 9]} />
        <meshStandardMaterial color="#5E8F53" roughness={1} />
      </mesh>
      <mesh position={[0, 2.65, 0]} castShadow>
        <coneGeometry args={[0.94, 1.4, 9]} />
        <meshStandardMaterial color="#6EA05F" roughness={1} />
      </mesh>
      <mesh position={[0, 3.3, 0]} castShadow>
        <coneGeometry args={[0.64, 1.1, 9]} />
        <meshStandardMaterial color="#7CB06A" roughness={1} />
      </mesh>
    </group>
  );
}

function RoundTree({ position, scale }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.2, 1.8, 10]} />
        <meshStandardMaterial color="#9C7658" roughness={1} />
      </mesh>
      <mesh position={[0, 2.2, 0]} castShadow>
        <sphereGeometry args={[1.0, 16, 14]} />
        <meshStandardMaterial color="#8DBE6A" roughness={0.95} />
      </mesh>
      <mesh position={[0.5, 2.65, 0.2]} castShadow>
        <sphereGeometry args={[0.68, 14, 12]} />
        <meshStandardMaterial color="#9CCB77" roughness={0.95} />
      </mesh>
    </group>
  );
}

export default function ForestPlace() {
  return (
    <group>
      {/* Tapis forestier */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[13, 48]} />
        <meshStandardMaterial color="#7FAF63" roughness={1} />
      </mesh>

      {/* Clairière */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0.5]}>
        <circleGeometry args={[3.4, 36]} />
        <meshStandardMaterial color="#C7E0A4" roughness={1} />
      </mesh>

      {/* Sentier */}
      <RoundedBox args={[2.2, 0.08, 4.0]} radius={0.04} smoothness={2} position={[0, 0.06, 8.6]}>
        <meshStandardMaterial color="#E4CFAF" roughness={1} />
      </RoundedBox>
      <RoundedBox args={[2.0, 0.08, 3.2]} radius={0.04} smoothness={2} position={[0.8, 0.06, 5.2]} rotation={[0, 0.22, 0]}>
        <meshStandardMaterial color="#E4CFAF" roughness={1} />
      </RoundedBox>
      <RoundedBox args={[2.2, 0.08, 2.4]} radius={0.04} smoothness={2} position={[0, 0.06, 3.2]}>
        <meshStandardMaterial color="#E4CFAF" roughness={1} />
      </RoundedBox>

      {/* Ruisseau */}
      <RoundedBox args={[17, 0.06, 2.4]} radius={0.1} smoothness={2} position={[0, 0.03, -2.8]}>
        <meshStandardMaterial color="#7FC7D9" roughness={0.35} metalness={0.06} />
      </RoundedBox>
      {[-1.9, 1.9].map((offset) => (
        <RoundedBox key={offset} args={[17, 0.05, 0.35]} radius={0.02} smoothness={1} position={[0, 0.05, -2.8 + offset]}>
          <meshStandardMaterial color="#C9A87E" roughness={1} />
        </RoundedBox>
      ))}

      {/* Petit pont */}
      <group position={[0.9, 0, -2.8]}>
        <RoundedBox args={[3.2, 0.16, 2.8]} radius={0.05} smoothness={2} position={[0, 0.5, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#C9A87E" roughness={0.95} />
        </RoundedBox>
        {[-1.5, 1.5].map((x) => (
          <group key={x}>
            <mesh position={[x, 0.85, -1.25]} castShadow>
              <cylinderGeometry args={[0.07, 0.07, 0.9, 8]} />
              <meshStandardMaterial color="#9C7658" roughness={1} />
            </mesh>
            <mesh position={[x, 0.85, 1.25]} castShadow>
              <cylinderGeometry args={[0.07, 0.07, 0.9, 8]} />
              <meshStandardMaterial color="#9C7658" roughness={1} />
            </mesh>
          </group>
        ))}
        {[-1.25, 1.25].map((z) => (
          <RoundedBox key={z} args={[3.2, 0.1, 0.12]} radius={0.03} smoothness={1} position={[0, 1.28, z]} castShadow>
            <meshStandardMaterial color="#9C7658" roughness={1} />
          </RoundedBox>
        ))}
      </group>

      {/* Arbres */}
      {PINES.map(([x, z, scale], index) => (
        <Pine key={`p-${index}`} position={[x, 0, z]} scale={scale} />
      ))}
      {ROUND_TREES.map(([x, z, scale], index) => (
        <RoundTree key={`r-${index}`} position={[x, 0, z]} scale={scale} />
      ))}

      {/* Buissons et fougères */}
      {BUSHES.map(([x, z, scale], index) => (
        <mesh key={`b-${index}`} position={[x, 0.28 * scale, z]} scale={scale} castShadow>
          <sphereGeometry args={[0.9, 12, 10]} />
          <meshStandardMaterial color={index % 2 === 0 ? "#7FB25F" : "#8FBF74"} roughness={1} />
        </mesh>
      ))}
      {[
        [-4.8, 2.0, 0.5],
        [4.4, 0.2, 0.55],
        [-1.0, 4.6, 0.45],
        [6.0, 1.2, 0.5],
      ].map(([x, z, scale], index) => (
        <mesh key={`f-${index}`} position={[x, 0.3, z]} scale={[scale, scale * 1.4, scale]} castShadow>
          <coneGeometry args={[0.7, 1.0, 7]} />
          <meshStandardMaterial color="#6EA05F" roughness={1} />
        </mesh>
      ))}

      {/* Champignons */}
      {MUSHROOMS.map(([x, z], index) => (
        <group key={`m-${index}`} position={[x, 0, z]}>
          <mesh position={[0, 0.13, 0]}>
            <cylinderGeometry args={[0.07, 0.08, 0.26, 8]} />
            <meshStandardMaterial color="#FFF6E4" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.29, 0]}>
            <sphereGeometry args={[0.18, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#D9695A" roughness={0.8} />
          </mesh>
        </group>
      ))}

      {/* Feu de camp dans la clairière */}
      <group position={[0, 0, 0.6]}>
        {[0, 1, 2, 3, 4, 5, 6].map((index) => {
          const angle = (index / 7) * Math.PI * 2;
          return (
            <mesh key={index} position={[Math.cos(angle) * 0.85, 0.14, Math.sin(angle) * 0.85]} castShadow>
              <icosahedronGeometry args={[0.2, 0]} />
              <meshStandardMaterial color="#B9B6AE" roughness={1} flatShading />
            </mesh>
          );
        })}
        {[0, 1, 2].map((index) => (
          <mesh
            key={index}
            position={[0, 0.2, 0]}
            rotation={[0, (index / 3) * Math.PI, 0.18]}
            castShadow
          >
            <cylinderGeometry args={[0.1, 0.12, 1.2, 8]} />
            <meshStandardMaterial color="#9C7658" roughness={1} />
          </mesh>
        ))}
        <mesh position={[0, 0.32, 0]}>
          <sphereGeometry args={[0.28, 12, 10]} />
          <meshStandardMaterial color="#FFB870" emissive="#FF8A4C" emissiveIntensity={2.4} />
        </mesh>
        <pointLight position={[0, 0.8, 0]} intensity={6} distance={9} decay={2} color="#FFB070" />
      </group>

      {/* Tronc couché */}
      <group position={[3.0, 0.26, -0.2]} rotation={[0, 0.6, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.28, 0.32, 2.6, 10]} />
          <meshStandardMaterial color="#9C7658" roughness={1} />
        </mesh>
      </group>

      {/* Lucioles */}
      {[
        [-1.4, 1.7, -0.6],
        [1.6, 2.2, 1.4],
        [-0.6, 1.3, 2.6],
        [2.4, 1.9, -1.4],
        [-2.8, 1.5, 0.2],
        [0.2, 2.4, -3.2],
      ].map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[0.08, 10, 10]} />
          <meshStandardMaterial color="#FFF3B0" emissive="#FFE07A" emissiveIntensity={2.6} />
        </mesh>
      ))}
    </group>
  );
}