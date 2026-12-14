import { RoundedBox } from "@react-three/drei";

const PEAKS = [
  { position: [-3.2, 0, -5.6], radius: 5.6, height: 8.0, color: "#B8C4D6" },
  { position: [-9.8, 0, -4.2], radius: 4.0, height: 5.6, color: "#A9B6CA" },
  { position: [3.4, 0, -6.6], radius: 4.4, height: 6.4, color: "#AFBCCF" },
  { position: [9.4, 0, -8.0], radius: 3.4, height: 4.8, color: "#A3B0C4" },
];

const PINES = [
  [-6.8, 0.4, 0.95],
  [5.6, 0.2, 1.05],
  [-10.6, 1.8, 0.85],
  [8.4, 2.6, 0.9],
  [-4.8, 4.4, 0.8],
  [3.0, 3.6, 0.85],
  [11.2, 0.4, 0.8],
  [-8.4, -1.2, 0.9],
];

const RIVER = [
  { position: [-2.8, 0.04, 3.6], size: [2.4, 0.06, 4.4], rotation: 0.2 },
  { position: [-1.0, 0.04, 6.8], size: [2.2, 0.06, 3.8], rotation: -0.28 },
  { position: [1.8, 0.04, 9.4], size: [2.0, 0.06, 3.2], rotation: -0.5 },
];

export default function MountainPlace() {
  return (
    <group>
      {/* Prairie d'altitude */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[14, 48]} />
        <meshStandardMaterial color="#A8C08C" roughness={1} />
      </mesh>

      {/* Reliefs */}
      {PEAKS.map((peak, index) => (
        <group key={index} position={peak.position}>
          <mesh position={[0, peak.height / 2, 0]} castShadow receiveShadow>
            <coneGeometry args={[peak.radius, peak.height, 16]} />
            <meshStandardMaterial color={peak.color} roughness={1} flatShading />
          </mesh>
          <mesh position={[0, peak.height - 0.55, 0]} castShadow>
            <coneGeometry args={[peak.radius * 0.36, 1.5, 16]} />
            <meshStandardMaterial color="#F6FAFF" roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Cascade */}
      <mesh position={[-3.2, 2.4, -1.2]} rotation={[0.06, 0, 0]}>
        <boxGeometry args={[1.0, 4.8, 0.16]} />
        <meshStandardMaterial
          color="#CFEFF7"
          emissive="#8FD3E8"
          emissiveIntensity={0.45}
          roughness={0.3}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Bassin */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[-2.6, 0.05, 1.2]}>
        <circleGeometry args={[2.6, 36]} />
        <meshStandardMaterial color="#8FD3E8" roughness={0.3} metalness={0.08} />
      </mesh>
      {[
        [-2.9, 0.12, 0.2],
        [-2.2, 0.1, 0.5],
        [-3.4, 0.1, 0.6],
      ].map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[0.19, 12, 12]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.5} transparent opacity={0.85} />
        </mesh>
      ))}

      {/* Rivière */}
      {RIVER.map((segment, index) => (
        <RoundedBox
          key={index}
          args={segment.size}
          radius={0.1}
          smoothness={2}
          position={segment.position}
          rotation={[0, segment.rotation, 0]}
        >
          <meshStandardMaterial color="#8FD3E8" roughness={0.3} metalness={0.08} />
        </RoundedBox>
      ))}

      {/* Passerelle */}
      <group position={[-2.6, 0, 3.4]} rotation={[0, 0.2, 0]}>
        <RoundedBox args={[3.4, 0.16, 1.8]} radius={0.05} smoothness={2} position={[0, 0.34, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#C9A87E" roughness={0.95} />
        </RoundedBox>
        {[-1.55, 1.55].map((x) => (
          <mesh key={x} position={[x, 0.62, 0]} castShadow>
            <boxGeometry args={[0.1, 0.7, 1.8]} />
            <meshStandardMaterial color="#9C7658" roughness={1} />
          </mesh>
        ))}
      </group>

      {/* Sapins */}
      {PINES.map(([x, z, scale], index) => (
        <group key={index} position={[x, 0, z]} scale={scale}>
          <mesh position={[0, 0.6, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.18, 1.2, 8]} />
            <meshStandardMaterial color="#8A6E5A" roughness={1} />
          </mesh>
          <mesh position={[0, 1.6, 0]} castShadow>
            <coneGeometry args={[1.0, 1.7, 9]} />
            <meshStandardMaterial color="#4F7A52" roughness={1} />
          </mesh>
          <mesh position={[0, 2.4, 0]} castShadow>
            <coneGeometry args={[0.72, 1.3, 9]} />
            <meshStandardMaterial color="#5C8A5C" roughness={1} />
          </mesh>
        </group>
      ))}

      {/* Rochers */}
      {[
        [-6.2, 0.3, 3.0, 0.9],
        [4.6, 0.22, 1.4, 0.65],
        [7.2, 0.26, 4.6, 0.8],
        [-9.6, 0.24, -1.4, 0.7],
        [1.4, 0.18, 5.8, 0.5],
      ].map(([x, y, z, scale], index) => (
        <mesh key={index} position={[x, y, z]} scale={scale} castShadow receiveShadow>
          <icosahedronGeometry args={[0.9, 0]} />
          <meshStandardMaterial color="#B9B6AE" roughness={1} flatShading />
        </mesh>
      ))}

      {/* Cairn */}
      <group position={[5.0, 0, -2.2]}>
        {[
          [0, 0.18, 0.62],
          [0.05, 0.52, 0.46],
          [0, 0.8, 0.32],
        ].map(([x, y, scale], index) => (
          <mesh key={index} position={[x, y, 0]} scale={[scale, scale * 0.7, scale]} castShadow>
            <icosahedronGeometry args={[0.6, 0]} />
            <meshStandardMaterial color="#A9A69E" roughness={1} flatShading />
          </mesh>
        ))}
      </group>

      {/* Fleurs alpines */}
      {[
        [-4.2, 5.6],
        [-1.4, 4.4],
        [3.8, 5.2],
        [6.4, 2.0],
        [-7.4, 2.2],
        [0.6, 3.0],
      ].map(([x, z], index) => (
        <group key={index} position={[x, 0, z]}>
          <mesh position={[0, 0.16, 0]}>
            <sphereGeometry args={[0.14, 10, 10]} />
            <meshStandardMaterial color="#8DBE6A" roughness={1} />
          </mesh>
          <mesh position={[0, 0.28, 0]}>
            <sphereGeometry args={[0.09, 10, 10]} />
            <meshStandardMaterial color={index % 2 === 0 ? "#FFD36E" : "#FFF6E4"} roughness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}