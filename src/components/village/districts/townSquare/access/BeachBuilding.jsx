import { RoundedBox } from "@react-three/drei";

export default function BeachBuilding() {
  return (
    <group>
      {/* Terrasse sablée */}
      <RoundedBox args={[5.6, 0.18, 3.8]} radius={0.06} smoothness={2} position={[0, 0.09, 0.3]} receiveShadow>
        <meshStandardMaterial color="#EFD9AE" roughness={1} />
      </RoundedBox>

      {/* Cabine de plage */}
      <RoundedBox args={[4.0, 2.0, 2.6]} radius={0.12} smoothness={3} position={[0, 1.2, -0.3]} castShadow receiveShadow>
        <meshStandardMaterial color="#F3E0C4" roughness={0.9} />
      </RoundedBox>

      {/* Toit plat */}
      <RoundedBox args={[4.6, 0.22, 3.1]} radius={0.06} smoothness={2} position={[0, 2.3, -0.3]} castShadow>
        <meshStandardMaterial color="#7FC7D9" roughness={0.8} />
      </RoundedBox>

      {/* Auvent rayé bleu */}
      <group position={[0, 2.0, 1.35]}>
        <RoundedBox args={[4.0, 0.1, 1.2]} radius={0.04} smoothness={2} rotation={[-0.2, 0, 0]} castShadow>
          <meshStandardMaterial color="#7FC7D9" roughness={0.85} />
        </RoundedBox>
        {[-1.5, -0.5, 0.5, 1.5].map((x) => (
          <RoundedBox
            key={x}
            args={[0.46, 0.05, 1.2]}
            radius={0.02}
            smoothness={1}
            rotation={[-0.2, 0, 0]}
            position={[x, 0.06, 0]}
          >
            <meshStandardMaterial color="#FFF6E4" roughness={0.85} />
          </RoundedBox>
        ))}
      </group>

      {/* Porte */}
      <RoundedBox args={[0.95, 1.5, 0.12]} radius={0.05} smoothness={3} position={[0, 0.9, 1.02]}>
        <meshStandardMaterial color="#8FD3E8" roughness={0.7} />
      </RoundedBox>

      {/* Planche de surf posée contre la cabine */}
      <group position={[2.3, 0.75, 0.9]} rotation={[0, 0.3, 0.16]}>
        <RoundedBox args={[0.5, 1.5, 0.08]} radius={0.24} smoothness={4} castShadow>
          <meshStandardMaterial color="#E68C5E" roughness={0.7} />
        </RoundedBox>
      </group>

      {/* Parasol */}
      <group position={[-2.4, 0, 2.4]}>
        <mesh position={[0, 1.0, 0]}>
          <cylinderGeometry args={[0.05, 0.06, 2.0, 8]} />
          <meshStandardMaterial color="#9C7658" roughness={1} />
        </mesh>
        <mesh position={[0, 2.05, 0]} castShadow>
          <coneGeometry args={[1.3, 0.55, 9]} />
          <meshStandardMaterial color="#E68C5E" roughness={0.85} />
        </mesh>
      </group>

      {/* Bouée */}
      <mesh position={[1.5, 1.45, 1.06]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.28, 0.09, 10, 20]} />
        <meshStandardMaterial color="#FF8DA1" roughness={0.7} />
      </mesh>

      <pointLight position={[0, 1.9, 2.2]} intensity={4} distance={8} decay={2} color="#FFE2B8" />
    </group>
  );
}