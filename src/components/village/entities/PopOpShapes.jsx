import { RoundedBox } from "@react-three/drei";

const skin = (color, extra = {}) => (
  <meshStandardMaterial color={color} roughness={0.62} metalness={0} {...extra} />
);

export function FelinShape() {
  return (
    <group>
      <mesh position={[0, 0.42, 0]} scale={[1, 0.95, 0.92]} castShadow>
        <sphereGeometry args={[0.3, 24, 20]} />
        {skin("#C8B4E8")}
      </mesh>
      <mesh position={[0, 0.38, 0.17]} scale={[0.62, 0.7, 0.5]} castShadow>
        <sphereGeometry args={[0.28, 20, 16]} />
        {skin("#FFF8E7")}
      </mesh>
      <mesh position={[0, 0.84, 0.02]} castShadow>
        <sphereGeometry args={[0.25, 24, 20]} />
        {skin("#C8B4E8")}
      </mesh>
      {[-1, 1].map((side) => (
        <mesh
          key={`ear${side}`}
          position={[0.15 * side, 1.03, 0]}
          rotation={[0, 0, -0.25 * side]}
          castShadow
        >
          <coneGeometry args={[0.09, 0.2, 12]} />
          {skin("#C8B4E8")}
        </mesh>
      ))}
      <mesh position={[0, 0.78, 0.24]}>
        <sphereGeometry args={[0.1, 16, 14]} />
        {skin("#FFF8E7")}
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={`eye${side}`} position={[0.09 * side, 0.87, 0.235]}>
          <sphereGeometry args={[0.037, 12, 12]} />
          {skin("#4B3A63", { roughness: 0.2 })}
        </mesh>
      ))}
      {[-1, 1].map((side) => (
        <mesh key={`blush${side}`} position={[0.155 * side, 0.79, 0.19]} scale={[1, 0.55, 0.4]}>
          <sphereGeometry args={[0.05, 12, 10]} />
          {skin("#FAD0D9")}
        </mesh>
      ))}
      <mesh position={[0.24, 0.52, -0.24]} rotation={[0.4, 0, -0.6]} castShadow>
        <capsuleGeometry args={[0.055, 0.34, 6, 12]} />
        {skin("#C8B4E8")}
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={`paw${side}`} position={[0.13 * side, 0.08, 0.1]} castShadow>
          <sphereGeometry args={[0.1, 14, 12]} />
          {skin("#FFF8E7")}
        </mesh>
      ))}
    </group>
  );
}

export function RobotShape() {
  return (
    <group>
      <RoundedBox args={[0.46, 0.42, 0.36]} radius={0.1} smoothness={4} position={[0, 0.42, 0]} castShadow>
        {skin("#F5E6D3")}
      </RoundedBox>
      <mesh position={[0, 0.45, 0.185]}>
        <circleGeometry args={[0.055, 16]} />
        {skin("#7DE1F4", { emissive: "#7DE1F4", emissiveIntensity: 1.5, roughness: 0.3 })}
      </mesh>
      <RoundedBox args={[0.46, 0.38, 0.4]} radius={0.12} smoothness={4} position={[0, 0.85, 0]} castShadow>
        {skin("#F5E6D3")}
      </RoundedBox>
      <RoundedBox args={[0.34, 0.16, 0.05]} radius={0.02} smoothness={3} position={[0, 0.86, 0.185]}>
        {skin("#3A3F47", { roughness: 0.35 })}
      </RoundedBox>
      {[-1, 1].map((side) => (
        <mesh key={`eye${side}`} position={[0.075 * side, 0.86, 0.21]}>
          <sphereGeometry args={[0.032, 12, 12]} />
          {skin("#7DE1F4", { emissive: "#7DE1F4", emissiveIntensity: 2 })}
        </mesh>
      ))}
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.014, 0.014, 0.16, 8]} />
        {skin("#7A808C")}
      </mesh>
      <mesh position={[0, 1.2, 0]}>
        <sphereGeometry args={[0.04, 12, 12]} />
        {skin("#7DE1F4", { emissive: "#7DE1F4", emissiveIntensity: 2.2 })}
      </mesh>
      {[-1, 1].map((side) => (
        <group key={`arm${side}`}>
          <mesh position={[0.28 * side, 0.44, 0]} rotation={[0, 0, 0.12 * side]} castShadow>
            <capsuleGeometry args={[0.055, 0.16, 5, 10]} />
            {skin("#F5E6D3")}
          </mesh>
          <mesh position={[0.3 * side, 0.3, 0.02]}>
            <sphereGeometry args={[0.05, 12, 10]} />
            {skin("#7A808C")}
          </mesh>
        </group>
      ))}
      {[-1, 1].map((side) => (
        <mesh key={`leg${side}`} position={[0.11 * side, 0.13, 0]} castShadow>
          <capsuleGeometry args={[0.06, 0.1, 5, 10]} />
          {skin("#7A808C")}
        </mesh>
      ))}
    </group>
  );
}

export function DragonShape() {
  return (
    <group>
      <mesh position={[0, 0.4, 0]} scale={[1, 0.95, 0.95]} castShadow>
        <sphereGeometry args={[0.3, 24, 20]} />
        {skin("#C4A1E2")}
      </mesh>
      <mesh position={[0, 0.34, 0.15]} scale={[0.7, 0.8, 0.6]}>
        <sphereGeometry args={[0.26, 20, 16]} />
        {skin("#FDF3E0")}
      </mesh>
      <mesh position={[0, 0.82, 0.02]} castShadow>
        <sphereGeometry args={[0.24, 24, 20]} />
        {skin("#C4A1E2")}
      </mesh>
      {[-1, 1].map((side) => (
        <mesh
          key={`horn${side}`}
          position={[0.1 * side, 0.99, -0.02]}
          rotation={[0, 0, -0.35 * side]}
          castShadow
        >
          <coneGeometry args={[0.045, 0.15, 10]} />
          {skin("#F9E4C5")}
        </mesh>
      ))}
      {[-1, 1].map((side) => (
        <mesh key={`eye${side}`} position={[0.085 * side, 0.85, 0.22]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          {skin("#4B3A63", { roughness: 0.2 })}
        </mesh>
      ))}
      <mesh position={[0, 0.73, 0.235]} scale={[1.5, 0.8, 0.5]}>
        <sphereGeometry args={[0.05, 12, 10]} />
        {skin("#6B4D8D")}
      </mesh>
      {[-1, 1].map((side) => (
        <mesh
          key={`wing${side}`}
          position={[0.33 * side, 0.6, -0.14]}
          rotation={[0.2, 0.9 * side, 0.35 * side]}
        >
          <circleGeometry args={[0.26, 3]} />
          {skin("#FDF3E0", { side: 2 })}
        </mesh>
      ))}
      <mesh position={[0, 0.28, -0.32]} rotation={[-1.1, 0, 0]} castShadow>
        <coneGeometry args={[0.09, 0.3, 10]} />
        {skin("#C4A1E2")}
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={`foot${side}`} position={[0.13 * side, 0.08, 0.08]} castShadow>
          <sphereGeometry args={[0.1, 14, 12]} />
          {skin("#F9E4C5")}
        </mesh>
      ))}
    </group>
  );
}

export function GhostShape() {
  return (
    <group>
      <mesh position={[0, 0.52, 0]} scale={[1, 1.08, 1]} castShadow>
        <sphereGeometry args={[0.3, 26, 22]} />
        {skin("#F5FFFA", { roughness: 0.45 })}
      </mesh>
      {[
        [-0.16, 0.26, 0],
        [0.16, 0.26, 0],
        [0, 0.22, 0.13],
      ].map((position) => (
        <mesh key={position.join("-")} position={position} castShadow>
          <sphereGeometry args={[0.13, 16, 14]} />
          {skin("#F5FFFA", { roughness: 0.45 })}
        </mesh>
      ))}
      {[-1, 1].map((side) => (
        <mesh key={`arm${side}`} position={[0.3 * side, 0.5, 0]} castShadow>
          <sphereGeometry args={[0.075, 14, 12]} />
          {skin("#F5FFFA", { roughness: 0.45 })}
        </mesh>
      ))}
      {[-1, 1].map((side) => (
        <mesh key={`eye${side}`} position={[0.1 * side, 0.57, 0.255]}>
          <sphereGeometry args={[0.048, 14, 12]} />
          {skin("#2F4F4F", { roughness: 0.25 })}
        </mesh>
      ))}
      <mesh position={[0, 0.45, 0.275]} scale={[1.5, 1, 0.5]}>
        <sphereGeometry args={[0.045, 12, 10]} />
        {skin("#2F4F4F", { roughness: 0.25 })}
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={`blush${side}`} position={[0.18 * side, 0.5, 0.22]} scale={[1, 0.6, 0.35]}>
          <sphereGeometry args={[0.05, 12, 10]} />
          {skin("#FFB6C1")}
        </mesh>
      ))}
    </group>
  );
}