import { Billboard } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { DoubleSide } from "three";

export default function SelectionRing({ active }) {
  const ringRef = useRef(null);
  const heartRef = useRef(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (ringRef.current) {
      ringRef.current.visible = active;
      const pulse = 1 + Math.sin(time * 2.4) * 0.06;
      ringRef.current.scale.setScalar(pulse);
    }
    if (heartRef.current) {
      heartRef.current.visible = active;
      heartRef.current.position.y = 1.4 + Math.sin(time * 2.2) * 0.06;
    }
  });

  return (
    <group>
      <group position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh ref={ringRef}>
          <ringGeometry args={[0.5, 0.68, 48]} />
          <meshBasicMaterial color="#FFB27A" transparent opacity={0.85} side={DoubleSide} />
        </mesh>
        <mesh>
          <circleGeometry args={[0.48, 40]} />
          <meshBasicMaterial color="#FFE3BC" transparent opacity={0.4} />
        </mesh>
      </group>

      <group ref={heartRef}>
        <Billboard>
          <mesh position={[-0.07, 0, 0]}>
            <sphereGeometry args={[0.085, 14, 14]} />
            <meshBasicMaterial color="#FF8DA1" />
          </mesh>
          <mesh position={[0.07, 0, 0]}>
            <sphereGeometry args={[0.085, 14, 14]} />
            <meshBasicMaterial color="#FF8DA1" />
          </mesh>
          <mesh position={[0, -0.12, 0]} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.13, 0.2, 16]} />
            <meshBasicMaterial color="#FF8DA1" />
          </mesh>
        </Billboard>
      </group>
    </group>
  );
}