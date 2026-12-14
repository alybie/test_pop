import { RoundedBox } from "@react-three/drei";

const PARASOLS = [
  { position: [-4.4, 0, 2.6], color: "#E68C5E" },
  { position: [1.6, 0, 4.6], color: "#7FC7D9" },
  { position: [5.6, 0, 0.8], color: "#FFD36E" },
];

const FOAM = [-11.2, -12.6, -14.4];

function Palm({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.4, 0]} rotation={[0, 0, 0.07]} castShadow>
        <cylinderGeometry args={[0.16, 0.26, 2.8, 10]} />
        <meshStandardMaterial color="#B08A63" roughness={1} />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((index) => {
        const angle = (index / 6) * Math.PI * 2;
        return (
          <mesh
            key={index}
            position={[Math.cos(angle) * 0.75, 2.85, Math.sin(angle) * 0.75]}
            rotation={[0, -angle, 0.5]}
            scale={[1, 0.28, 0.5]}
            castShadow
          >
            <sphereGeometry args={[1.15, 12, 10]} />
            <meshStandardMaterial color={index % 2 === 0 ? "#6EA05F" : "#7FB25F"} roughness={0.95} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function BeachPlace() {
  return (
    <group>
      {/* Sable */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <circleGeometry args={[11.5, 48]} />
        <meshStandardMaterial color="#F3DCB0" roughness={1} />
      </mesh>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 2.4]}>
        <circleGeometry args={[6.4, 40]} />
        <meshStandardMaterial color="#F8E4BE" roughness={1} />
      </mesh>

      {/* Océan */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, -20]}>
        <planeGeometry args={[44, 34]} />
        <meshStandardMaterial color="#7FC7D9" roughness={0.35} metalness={0.08} transparent opacity={0.94} />
      </mesh>

      {/* Eau peu profonde */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, -15]}>
        <planeGeometry args={[34, 9]} />
        <meshStandardMaterial color="#A9E3EC" roughness={0.4} transparent opacity={0.6} />
      </mesh>

      {/* Écume */}
      {FOAM.map((z, index) => (
        <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, z]}>
          <planeGeometry args={[16 - index * 2, 0.9]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.6} transparent opacity={0.85 - index * 0.15} />
        </mesh>
      ))}

      {/* Ponton */}
      <group position={[-7.6, 0, 0]}>
        {[-4.5, -6.5, -8.5, -10.5, -12.5].map((z) => (
          <group key={z}>
            <RoundedBox args={[2.4, 0.16, 1.9]} radius={0.05} smoothness={2} position={[0, 0.34, z]} castShadow receiveShadow>
              <meshStandardMaterial color="#C9A87E" roughness={0.95} />
            </RoundedBox>
            {[-0.95, 0.95].map((x) => (
              <mesh key={x} position={[x, 0.02, z]} castShadow>
                <cylinderGeometry args={[0.1, 0.12, 1.2, 8]} />
                <meshStandardMaterial color="#9C7658" roughness={1} />
              </mesh>
            ))}
          </group>
        ))}
        <mesh position={[1.05, 0.9, -12.4]} castShadow>
          <cylinderGeometry args={[0.1, 0.12, 1.9, 8]} />
          <meshStandardMaterial color="#9C7658" roughness={1} />
        </mesh>
        <mesh position={[1.05, 1.9, -12.4]}>
          <sphereGeometry args={[0.16, 12, 12]} />
          <meshStandardMaterial color="#FFD9A0" emissive="#FFB870" emissiveIntensity={2.2} />
        </mesh>
      </group>

      {/* Parasols et serviettes */}
      {PARASOLS.map((parasol, index) => (
        <group key={index} position={parasol.position}>
          <mesh position={[0, 1.05, 0]}>
            <cylinderGeometry args={[0.05, 0.06, 2.1, 8]} />
            <meshStandardMaterial color="#9C7658" roughness={1} />
          </mesh>
          <mesh position={[0, 2.15, 0]} castShadow>
            <coneGeometry args={[1.45, 0.62, 9]} />
            <meshStandardMaterial color={parasol.color} roughness={0.85} />
          </mesh>
          <group position={[0.9, 0.05, 1.1]} rotation={[0, 0.4 + index * 0.3, 0]}>
            <RoundedBox args={[1.5, 0.05, 2.1]} radius={0.03} smoothness={2} receiveShadow>
              <meshStandardMaterial color={index === 1 ? "#FFF6E4" : "#F0B36A"} roughness={0.95} />
            </RoundedBox>
          </group>
        </group>
      ))}

      {/* Chaise de surveillance */}
      <group position={[7.6, 0, -1.6]} rotation={[0, -0.5, 0]}>
        {[
          [-0.5, -0.5],
          [0.5, -0.5],
          [-0.5, 0.5],
          [0.5, 0.5],
        ].map(([x, z], index) => (
          <mesh key={index} position={[x, 0.85, z]} rotation={[z * 0.16, 0, -x * 0.16]} castShadow>
            <boxGeometry args={[0.1, 1.7, 0.1]} />
            <meshStandardMaterial color="#C9A87E" roughness={1} />
          </mesh>
        ))}
        <RoundedBox args={[1.5, 0.12, 1.5]} radius={0.04} smoothness={2} position={[0, 1.7, 0]} castShadow>
          <meshStandardMaterial color="#E7D3B6" roughness={0.9} />
        </RoundedBox>
        <RoundedBox args={[1.5, 0.7, 0.1]} radius={0.04} smoothness={2} position={[0, 2.1, -0.7]} castShadow>
          <meshStandardMaterial color="#E7D3B6" roughness={0.9} />
        </RoundedBox>
      </group>

      {/* Palmiers */}
      <Palm position={[-9.4, 0, 5.4]} scale={1.05} />
      <Palm position={[9.6, 0, 5.8]} scale={0.9} />
      <Palm position={[10.4, 0, -3.4]} scale={0.8} />

      {/* Rochers */}
      {[
        [-6.2, 0.3, -3.4, 0.95],
        [4.4, 0.22, -5.2, 0.7],
        [-2.6, 0.18, -6.4, 0.55],
        [8.4, 0.26, 2.4, 0.6],
      ].map(([x, y, z, scale], index) => (
        <mesh key={index} position={[x, y, z]} scale={scale} castShadow receiveShadow>
          <icosahedronGeometry args={[0.9, 0]} />
          <meshStandardMaterial color="#C9BCA8" roughness={1} flatShading />
        </mesh>
      ))}

      {/* Bouée et ballon */}
      <mesh position={[2.9, 1.5, -0.6]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.34, 0.11, 10, 20]} />
        <meshStandardMaterial color="#FF8DA1" roughness={0.7} />
      </mesh>
      <mesh position={[3.4, 0.32, 1.4]} castShadow>
        <sphereGeometry args={[0.32, 16, 14]} />
        <meshStandardMaterial color="#FFF6E4" roughness={0.7} />
      </mesh>

      {/* Coquillages et étoile de mer */}
      {[
        [-1.4, 5.4],
        [2.6, 3.2],
        [-3.6, 4.2],
        [0.6, 7.4],
      ].map(([x, z], index) => (
        <mesh key={index} position={[x, 0.08, z]}>
          <sphereGeometry args={[0.13, 10, 10]} />
          <meshStandardMaterial color="#FFF1DC" roughness={0.7} />
        </mesh>
      ))}
      <group position={[-2.4, 0.1, 6.2]} rotation={[-Math.PI / 2, 0, 0.4]}>
        <mesh castShadow>
          <torusGeometry args={[0.26, 0.06, 6, 5]} />
          <meshStandardMaterial color="#FF8DA1" roughness={0.8} />
        </mesh>
      </group>

      {/* Barque au large */}
      <group position={[13, 0.05, -18]} rotation={[0, 0.5, 0]}>
        <RoundedBox args={[2.8, 0.5, 1.2]} radius={0.2} smoothness={3} castShadow>
          <meshStandardMaterial color="#C97A55" roughness={0.85} />
        </RoundedBox>
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry args={[2.3, 0.1, 0.9]} />
          <meshStandardMaterial color="#F3E0C4" roughness={0.9} />
        </mesh>
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 2.4, 8]} />
          <meshStandardMaterial color="#8A6E5A" roughness={1} />
        </mesh>
        <mesh position={[0.65, 1.9, 0]} rotation={[0, 0, -0.1]}>
          <planeGeometry args={[1.2, 1.5]} />
          <meshStandardMaterial color="#FFF6E4" roughness={0.9} side={2} />
        </mesh>
      </group>

      <pointLight position={[-7.6, 1.9, -12.4]} intensity={4} distance={9} decay={2} color="#FFD9A8" />
    </group>
  );
}