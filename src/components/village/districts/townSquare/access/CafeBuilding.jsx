import { RoundedBox } from "@react-three/drei";

export default function CafeBuilding() {
  return (
    <group>
      {/* Terrasse au sol */}
      <RoundedBox args={[5.4, 0.16, 3.8]} radius={0.06} smoothness={2} position={[0, 0.08, 0.3]} receiveShadow>
        <meshStandardMaterial color="#E7D3B6" roughness={1} />
      </RoundedBox>

      {/* Corps du café */}
      <RoundedBox args={[4.6, 2.3, 3.2]} radius={0.14} smoothness={3} position={[0, 1.3, -0.2]} castShadow receiveShadow>
        <meshStandardMaterial color="#F8E7CD" roughness={0.9} />
      </RoundedBox>

      {/* Toit */}
      <mesh position={[0, 2.85, -0.2]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[3.7, 1.25, 4]} />
        <meshStandardMaterial color="#D98B62" roughness={0.95} />
      </mesh>

      {/* Porte */}
      <RoundedBox args={[1.0, 1.6, 0.14]} radius={0.06} smoothness={3} position={[0, 0.95, 1.32]}>
        <meshStandardMaterial color="#A9603F" roughness={0.85} />
      </RoundedBox>

      {/* Fenêtres éclairées */}
      {[-1.35, 1.35].map((x) => (
        <RoundedBox key={x} args={[0.85, 0.85, 0.12]} radius={0.05} smoothness={3} position={[x, 1.5, 1.32]}>
          <meshStandardMaterial color="#FFCE8A" emissive="#FFB870" emissiveIntensity={1.1} roughness={0.5} />
        </RoundedBox>
      ))}

      {/* Auvent rayé */}
      <group position={[0, 2.15, 1.6]}>
        <RoundedBox args={[4.4, 0.12, 1.1]} radius={0.04} smoothness={2} rotation={[-0.18, 0, 0]} castShadow>
          <meshStandardMaterial color="#E68C5E" roughness={0.85} />
        </RoundedBox>
        {[-1.65, -0.55, 0.55, 1.65].map((x) => (
          <RoundedBox
            key={x}
            args={[0.5, 0.05, 1.1]}
            radius={0.02}
            smoothness={1}
            rotation={[-0.18, 0, 0]}
            position={[x, 0.07, 0]}
          >
            <meshStandardMaterial color="#FFF6E4" roughness={0.85} />
          </RoundedBox>
        ))}
      </group>

      {/* Enseigne */}
      <RoundedBox args={[1.5, 0.46, 0.1]} radius={0.05} smoothness={2} position={[0, 2.45, 1.35]} castShadow>
        <meshStandardMaterial color="#C97A55" roughness={0.8} />
      </RoundedBox>

      {/* Tabourets de terrasse */}
      {[-1.7, 1.7].map((x) => (
        <mesh key={x} position={[x, 0.22, 2.0]} castShadow>
          <cylinderGeometry args={[0.2, 0.22, 0.44, 12]} />
          <meshStandardMaterial color="#E0A878" roughness={0.9} />
        </mesh>
      ))}

      <pointLight position={[0, 1.8, 2.2]} intensity={5} distance={8} decay={2} color="#FFC48A" />
    </group>
  );
}