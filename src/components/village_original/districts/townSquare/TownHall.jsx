import { RoundedBox } from "@react-three/drei";

const cream = <meshStandardMaterial color="#F8E7CD" roughness={0.85} />;
const trim = <meshStandardMaterial color="#C97A55" roughness={0.8} />;

export default function TownHall({ onSelect }) {
  return (
    <group
      position={[0, 0, -15]}
      onClick={(event) => {
        event.stopPropagation();
        onSelect();
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* Perron */}
      <RoundedBox args={[9.8, 0.5, 6.6]} radius={0.16} smoothness={3} position={[0, 0.25, 0.7]} receiveShadow castShadow>
        <meshStandardMaterial color="#E7D3B6" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[5.2, 0.34, 1.1]} radius={0.08} smoothness={2} position={[0, 0.17, 4.35]} receiveShadow castShadow>
        <meshStandardMaterial color="#EFDDC2" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[5.8, 0.18, 0.8]} radius={0.06} smoothness={2} position={[0, 0.09, 5.1]} receiveShadow castShadow>
        <meshStandardMaterial color="#EAD7BA" roughness={0.9} />
      </RoundedBox>

      {/* Corps du bâtiment */}
      <RoundedBox args={[7.2, 3.8, 4.6]} radius={0.2} smoothness={4} position={[0, 2.4, 0.6]} castShadow receiveShadow>
        {cream}
      </RoundedBox>

      {/* Toit de chaume */}
      <mesh position={[0, 5.5, 0.6]} rotation={[0, Math.PI / 8, 0]} castShadow>
        <coneGeometry args={[5.05, 2.4, 8]} />
        <meshStandardMaterial color="#D98B62" roughness={0.95} />
      </mesh>
      <mesh position={[0, 4.35, 0.6]} rotation={[0, Math.PI / 8, 0]}>
        <cylinderGeometry args={[5.1, 5.15, 0.22, 8]} />
        <meshStandardMaterial color="#C97A55" roughness={0.9} />
      </mesh>

      {/* Tour de l'horloge */}
      <RoundedBox args={[1.95, 2.6, 1.95]} radius={0.14} smoothness={4} position={[0, 5.95, 0.6]} castShadow>
        {cream}
      </RoundedBox>
      <mesh position={[0, 7.5, 0.6]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[1.6, 1.1, 4]} />
        <meshStandardMaterial color="#D98B62" roughness={0.95} />
      </mesh>

      {/* Cadran */}
      <mesh position={[0, 6.15, 1.6]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.12, 32]} />
        <meshStandardMaterial color="#FFF7E6" roughness={0.6} />
      </mesh>
      <mesh position={[0, 6.15, 1.63]}>
        <torusGeometry args={[0.62, 0.07, 8, 32]} />
        {trim}
      </mesh>
      <mesh position={[0, 6.28, 1.67]}>
        <boxGeometry args={[0.06, 0.34, 0.04]} />
        <meshStandardMaterial color="#8A5A3B" />
      </mesh>
      <mesh position={[0.11, 6.15, 1.67]}>
        <boxGeometry args={[0.24, 0.055, 0.04]} />
        <meshStandardMaterial color="#8A5A3B" />
      </mesh>

      {/* Porte et arche */}
      <RoundedBox args={[1.8, 2.4, 0.3]} radius={0.1} smoothness={3} position={[0, 1.7, 2.85]}>
        <meshStandardMaterial color="#A9603F" roughness={0.8} />
      </RoundedBox>
      <mesh position={[0, 2.9, 2.85]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.9, 0.9, 0.3, 24, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color="#A9603F" roughness={0.8} />
      </mesh>

      {/* Fenêtres éclairées */}
      {[-1.95, 1.95].map((x) => (
        <group key={x} position={[x, 2.65, 2.88]}>
          <RoundedBox args={[1.0, 1.4, 0.14]} radius={0.05} smoothness={3}>
            <meshStandardMaterial
              color="#FFCE8A"
              emissive="#FFB870"
              emissiveIntensity={1.1}
              roughness={0.5}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.05]}>
            <boxGeometry args={[0.05, 1.3, 0.06]} />
            {trim}
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <boxGeometry args={[0.92, 0.05, 0.06]} />
            {trim}
          </mesh>
        </group>
      ))}

      {/* Colonnes */}
      {[-3.15, 3.15].map((x) => (
        <mesh key={x} position={[x, 2.1, 2.85]} castShadow>
          <cylinderGeometry args={[0.2, 0.22, 3.2, 16]} />
          <meshStandardMaterial color="#FBF0DC" roughness={0.7} />
        </mesh>
      ))}

      {/* Auvent */}
      <RoundedBox args={[4.6, 0.22, 1.3]} radius={0.1} smoothness={3} position={[0, 4.2, 3.15]} castShadow>
        {trim}
      </RoundedBox>

      {/* Lanternes du parvis */}
      {[-3.9, 3.9].map((x) => (
        <group key={x} position={[x, 0.5, 3.9]}>
          <mesh position={[0, 0.7, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.06, 1.4, 8]} />
            <meshStandardMaterial color="#8A6E5A" roughness={1} />
          </mesh>
          <mesh position={[0, 1.48, 0]}>
            <sphereGeometry args={[0.17, 16, 16]} />
            <meshStandardMaterial color="#FFD9A0" emissive="#FFB870" emissiveIntensity={2.2} />
          </mesh>
        </group>
      ))}

      {/* Drapeau */}
      <mesh position={[0, 8.5, 0.6]}>
        <cylinderGeometry args={[0.025, 0.025, 1.1, 6]} />
        <meshStandardMaterial color="#8A6E5A" />
      </mesh>
      <mesh position={[0.28, 8.85, 0.6]} rotation={[0, 0, -Math.PI / 2]}>
        <circleGeometry args={[0.24, 3]} />
        <meshStandardMaterial color="#E68C5E" side={2} />
      </mesh>

      <pointLight position={[0, 2.6, 4.6]} intensity={9} distance={11} decay={2} color="#FFC48A" />
    </group>
  );
}