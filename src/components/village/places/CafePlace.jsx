import { RoundedBox } from "@react-three/drei";

const TERRACE_TABLES = [
  [-2.7, 0, 3.4],
  [0, 0, 4.1],
  [2.7, 0, 3.4],
];

const INDOOR_TABLES = [
  [-2.5, 0, -0.7],
  [2.5, 0, -0.7],
];

const JARS = [-1.7, -1.15, -0.6, -0.05, 0.5, 1.05];

function Stool({ position }) {
  return (
    <mesh position={position} castShadow>
      <cylinderGeometry args={[0.18, 0.2, 0.42, 12]} />
      <meshStandardMaterial color="#E0A878" roughness={0.9} />
    </mesh>
  );
}

function RoundTable({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.48, 0.48, 0.09, 20]} />
        <meshStandardMaterial color="#F3E0C4" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.37, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 0.72, 10]} />
        <meshStandardMaterial color="#9C7658" roughness={1} />
      </mesh>
      <Stool position={[0.8, 0.21, 0.12]} />
      <Stool position={[-0.8, 0.21, 0.12]} />
    </group>
  );
}

export default function CafePlace() {
  return (
    <group>
      {/* Sol intérieur */}
      <RoundedBox args={[8.6, 0.22, 6.2]} radius={0.05} smoothness={2} position={[0, 0.11, -1.4]} receiveShadow>
        <meshStandardMaterial color="#C89B6E" roughness={0.95} />
      </RoundedBox>

      {/* Murs (façade ouverte pour voir l'intérieur) */}
      <RoundedBox args={[8.6, 3.4, 0.36]} radius={0.08} smoothness={2} position={[0, 1.8, -4.4]} castShadow receiveShadow>
        <meshStandardMaterial color="#F8E7CD" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[0.36, 3.4, 6.2]} radius={0.08} smoothness={2} position={[-4.3, 1.8, -1.4]} castShadow receiveShadow>
        <meshStandardMaterial color="#F8E7CD" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[0.36, 3.4, 3.3]} radius={0.08} smoothness={2} position={[4.3, 1.8, -2.85]} castShadow receiveShadow>
        <meshStandardMaterial color="#F8E7CD" roughness={0.9} />
      </RoundedBox>

      {/* Couronnement des murs */}
      <RoundedBox args={[8.9, 0.22, 0.5]} radius={0.06} smoothness={2} position={[0, 3.5, -4.4]} castShadow>
        <meshStandardMaterial color="#D98B62" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[0.5, 0.22, 6.3]} radius={0.06} smoothness={2} position={[-4.3, 3.5, -1.4]} castShadow>
        <meshStandardMaterial color="#D98B62" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[0.5, 0.22, 3.4]} radius={0.06} smoothness={2} position={[4.3, 3.5, -2.85]} castShadow>
        <meshStandardMaterial color="#D98B62" roughness={0.9} />
      </RoundedBox>

      {/* Comptoir */}
      <RoundedBox args={[5.6, 1.0, 1.2]} radius={0.08} smoothness={2} position={[0, 0.62, -3.1]} castShadow receiveShadow>
        <meshStandardMaterial color="#A9603F" roughness={0.85} />
      </RoundedBox>
      <RoundedBox args={[5.9, 0.14, 1.4]} radius={0.05} smoothness={2} position={[0, 1.19, -3.1]} castShadow>
        <meshStandardMaterial color="#E7D3B6" roughness={0.7} />
      </RoundedBox>

      {/* Étagères et bocaux */}
      {[1.95, 2.6].map((y) => (
        <RoundedBox key={y} args={[4.8, 0.12, 0.5]} radius={0.03} smoothness={1} position={[0, y, -4.05]} castShadow>
          <meshStandardMaterial color="#B98A63" roughness={0.9} />
        </RoundedBox>
      ))}
      {JARS.map((x, index) => (
        <mesh key={x} position={[x, 2.19, -4.05]} castShadow>
          <cylinderGeometry args={[0.13, 0.13, 0.36 + (index % 3) * 0.07, 10]} />
          <meshStandardMaterial color={index % 2 === 0 ? "#E8B98A" : "#F0D9A8"} roughness={0.6} />
        </mesh>
      ))}

      {/* Machine à café */}
      <RoundedBox args={[1.15, 0.75, 0.68]} radius={0.06} smoothness={2} position={[-1.7, 1.64, -3.1]} castShadow>
        <meshStandardMaterial color="#7A6B60" roughness={0.5} metalness={0.25} />
      </RoundedBox>
      <mesh position={[-1.7, 1.34, -2.72]}>
        <cylinderGeometry args={[0.16, 0.12, 0.16, 10]} />
        <meshStandardMaterial color="#F3E0C4" roughness={0.6} />
      </mesh>

      {/* Ardoise du menu */}
      <RoundedBox args={[1.9, 1.15, 0.1]} radius={0.04} smoothness={2} position={[2.5, 2.35, -4.15]}>
        <meshStandardMaterial color="#4A3B32" roughness={0.95} />
      </RoundedBox>
      {[2.55, 2.32, 2.09].map((y) => (
        <mesh key={y} position={[2.5, y, -4.08]}>
          <boxGeometry args={[1.35, 0.05, 0.02]} />
          <meshStandardMaterial color="#FFF6E4" roughness={0.8} />
        </mesh>
      ))}

      {/* Lampes suspendues */}
      {[-2.1, 0, 2.1].map((x) => (
        <group key={x} position={[x, 0, -1.9]}>
          <mesh position={[0, 2.85, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 1.3, 6]} />
            <meshStandardMaterial color="#6E5645" roughness={1} />
          </mesh>
          <mesh position={[0, 2.18, 0]}>
            <sphereGeometry args={[0.19, 14, 14]} />
            <meshStandardMaterial color="#FFD9A0" emissive="#FFB870" emissiveIntensity={2.4} />
          </mesh>
        </group>
      ))}

      {/* Tapis */}
      <RoundedBox args={[3.4, 0.04, 2.4]} radius={0.04} smoothness={1} position={[0, 0.24, -0.9]}>
        <meshStandardMaterial color="#D98B62" roughness={1} />
      </RoundedBox>

      {/* Tables intérieures */}
      {INDOOR_TABLES.map((position, index) => (
        <RoundTable key={index} position={position} />
      ))}

      {/* Terrasse en pierre */}
      <RoundedBox args={[9.6, 0.18, 4.6]} radius={0.06} smoothness={2} position={[0, 0.09, 3.1]} receiveShadow>
        <meshStandardMaterial color="#E7D3B6" roughness={0.95} />
      </RoundedBox>

      {/* Auvent rayé et poteaux */}
      <group position={[0, 3.15, 3.0]}>
        <RoundedBox args={[9.0, 0.14, 2.8]} radius={0.05} smoothness={2} rotation={[-0.12, 0, 0]} castShadow>
          <meshStandardMaterial color="#E68C5E" roughness={0.85} />
        </RoundedBox>
        {[-3.3, -1.9, -0.5, 0.9, 2.3].map((x) => (
          <RoundedBox
            key={x}
            args={[0.62, 0.05, 2.8]}
            radius={0.02}
            smoothness={1}
            rotation={[-0.12, 0, 0]}
            position={[x, 0.09, 0]}
          >
            <meshStandardMaterial color="#FFF6E4" roughness={0.85} />
          </RoundedBox>
        ))}
      </group>
      {[-4.3, 4.3].map((x) => (
        <mesh key={x} position={[x, 1.55, 3.1]} castShadow>
          <cylinderGeometry args={[0.08, 0.09, 3.1, 10]} />
          <meshStandardMaterial color="#9C7658" roughness={1} />
        </mesh>
      ))}

      {/* Guirlande lumineuse */}
      {[-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6].map((x) => (
        <mesh key={x} position={[x, 2.82 - Math.abs(x) * 0.05, 3.1]}>
          <sphereGeometry args={[0.09, 10, 10]} />
          <meshStandardMaterial color="#FFF3B0" emissive="#FFE07A" emissiveIntensity={2.6} />
        </mesh>
      ))}

      {/* Tables de terrasse */}
      {TERRACE_TABLES.map((position, index) => (
        <RoundTable key={index} position={position} />
      ))}

      {/* Ardoise de rue */}
      <group position={[4.6, 0, 4.4]} rotation={[0, -0.4, 0]}>
        <mesh position={[0, 0.6, 0]} rotation={[0.16, 0, 0]} castShadow>
          <boxGeometry args={[1.1, 1.2, 0.08]} />
          <meshStandardMaterial color="#4A3B32" roughness={0.95} />
        </mesh>
      </group>

      {/* Jardinières */}
      {[-4.7, 4.7].map((x) => (
        <group key={x} position={[x, 0.2, 5.1]}>
          <RoundedBox args={[0.8, 0.42, 0.7]} radius={0.05} smoothness={2} castShadow>
            <meshStandardMaterial color="#C97A55" roughness={0.9} />
          </RoundedBox>
          <mesh position={[0, 0.34, 0]} castShadow>
            <sphereGeometry args={[0.34, 14, 14]} />
            <meshStandardMaterial color="#8DBE6A" roughness={1} />
          </mesh>
        </group>
      ))}

      {/* Lanternes d'entrée */}
      {[-3.4, 3.4].map((x) => (
        <group key={x} position={[x, 0, 1.2]}>
          <mesh position={[0, 1.1, 0]}>
            <cylinderGeometry args={[0.045, 0.05, 2.2, 8]} />
            <meshStandardMaterial color="#8A6E5A" roughness={1} />
          </mesh>
          <mesh position={[0, 2.2, 0]}>
            <sphereGeometry args={[0.17, 14, 14]} />
            <meshStandardMaterial color="#FFD9A0" emissive="#FFB870" emissiveIntensity={2.2} />
          </mesh>
        </group>
      ))}

      {/* Arbres du jardin */}
      {[
        [-7.2, 0, 1.6, 1.0],
        [7.4, 0, -2.6, 0.85],
      ].map(([x, y, z, scale], index) => (
        <group key={index} position={[x, y, z]} scale={scale}>
          <mesh position={[0, 0.9, 0]} castShadow>
            <cylinderGeometry args={[0.17, 0.23, 1.8, 10]} />
            <meshStandardMaterial color="#9C7658" roughness={1} />
          </mesh>
          <mesh position={[0, 2.2, 0]} castShadow>
            <sphereGeometry args={[1.1, 18, 16]} />
            <meshStandardMaterial color="#8DBE6A" roughness={0.95} />
          </mesh>
          <mesh position={[0.5, 2.7, 0.25]} castShadow>
            <sphereGeometry args={[0.74, 16, 14]} />
            <meshStandardMaterial color="#9CCB77" roughness={0.95} />
          </mesh>
        </group>
      ))}

      <pointLight position={[0, 2.2, 3.2]} intensity={9} distance={12} decay={2} color="#FFC48A" />
      <pointLight position={[0, 2.4, -2.6]} intensity={6} distance={9} decay={2} color="#FFD9A8" />
    </group>
  );
}