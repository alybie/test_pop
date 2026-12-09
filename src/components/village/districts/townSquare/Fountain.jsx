import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

const RIPPLE_COUNT = 3;

export default function Fountain() {
  const ripples = useRef([]);
  const eggRef = useRef(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    ripples.current.forEach((mesh, index) => {
      if (!mesh) return;
      const progress = (time * 0.28 + index / RIPPLE_COUNT) % 1;
      mesh.scale.setScalar(0.45 + progress * 1.5);
      mesh.material.opacity = (1 - progress) * 0.4;
    });

    if (eggRef.current) {
      eggRef.current.position.y = 1.82 + Math.sin(time * 1.3) * 0.05;
      eggRef.current.rotation.y = time * 0.25;
    }
  });

  return (
    <group>
      <mesh position={[0, 0.25, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[2.7, 2.85, 0.5, 48]} />
        <meshStandardMaterial color="#E6D2B2" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.52, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[2.62, 0.2, 10, 48]} />
        <meshStandardMaterial color="#DCC7A6" roughness={0.85} />
      </mesh>

      {/* Eau */}
      <mesh position={[0, 0.5, 0]} receiveShadow>
        <cylinderGeometry args={[2.4, 2.4, 0.12, 48]} />
        <meshStandardMaterial
          color="#A9DCEA"
          roughness={0.15}
          metalness={0.1}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Ondulations */}
      {Array.from({ length: RIPPLE_COUNT }).map((_, index) => (
        <mesh
          key={index}
          ref={(node) => {
            ripples.current[index] = node;
          }}
          position={[0, 0.58, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.85, 1.0, 48]} />
          <meshBasicMaterial color="#EAF9FF" transparent opacity={0.35} />
        </mesh>
      ))}

      {/* Piédestal */}
      <mesh position={[0, 0.95, 0]} castShadow>
        <cylinderGeometry args={[0.45, 0.6, 0.9, 24]} />
        <meshStandardMaterial color="#E2CDAC" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.42, 0]} castShadow>
        <cylinderGeometry args={[0.95, 0.8, 0.22, 32]} />
        <meshStandardMaterial color="#E6D2B2" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.53, 0]}>
        <cylinderGeometry args={[0.82, 0.82, 0.08, 32]} />
        <meshStandardMaterial color="#A9DCEA" roughness={0.15} transparent opacity={0.9} />
      </mesh>

      {/* L'œuf lumineux, cœur du village */}
      <group ref={eggRef} position={[0, 1.82, 0]}>
        <mesh scale={[1, 1.25, 1]} castShadow>
          <sphereGeometry args={[0.3, 28, 24]} />
          <meshStandardMaterial
            color="#FFF3D2"
            emissive="#FFE0A8"
            emissiveIntensity={0.85}
            roughness={0.4}
          />
        </mesh>
        <pointLight intensity={5} distance={8} decay={2} color="#FFE0A8" />
      </group>
    </group>
  );
}