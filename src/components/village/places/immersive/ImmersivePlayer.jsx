import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import PopOpGLBLoader from "../../entities/PopOpGLBLoader";
import PopOpPlaceholder from "../../entities/PopOpPlaceholder";
import { SPECIES } from "../../entities/species";
import { dampAngle } from "../../systems/useAutonomousWalk";
import { useImmersiveControls } from "./useImmersiveControls";
import { useImmersiveState } from "./immersiveStore";

const SPEED = 2.5;

function clampToArea(x, z, bounds, obstacles) {
  const ex = (x - bounds.cx) / bounds.rx;
  const ez = (z - bounds.cz) / bounds.rz;
  const distance = Math.hypot(ex, ez);

  let nx = x;
  let nz = z;

  if (distance > 1) {
    nx = bounds.cx + (ex / distance) * bounds.rx;
    nz = bounds.cz + (ez / distance) * bounds.rz;
  }

  obstacles.forEach((obstacle) => {
    const dx = nx - obstacle.x;
    const dz = nz - obstacle.z;
    const gap = Math.hypot(dx, dz);
    if (gap < obstacle.r && gap > 0.001) {
      nx = obstacle.x + (dx / gap) * obstacle.r;
      nz = obstacle.z + (dz / gap) * obstacle.r;
    }
  });

  return [nx, nz];
}

export default function ImmersivePlayer({ groupRef, store, bounds, obstacles, spawn, species = "felin" }) {
  const bodyRef = useRef(null);
  const phase = useRef(0);
  const vector = useImmersiveControls(store.joystick);
  const { talking } = useImmersiveState(store);
  const model = SPECIES[species];

  useFrame((_, delta) => {
    const group = groupRef.current;
    const body = bodyRef.current;
    if (!group || !body) return;

    const dt = Math.min(delta, 0.05);
    const input = talking ? { x: 0, z: 0 } : vector.current;
    const length = Math.hypot(input.x, input.z);
    const moving = length > 0.08;

    if (moving) {
      const nx = input.x / length;
      const nz = input.z / length;
      const [px, pz] = clampToArea(
        group.position.x + nx * SPEED * Math.min(1, length) * dt,
        group.position.z + nz * SPEED * Math.min(1, length) * dt,
        bounds,
        obstacles
      );
      group.position.x = px;
      group.position.z = pz;
      group.rotation.y = dampAngle(group.rotation.y, Math.atan2(nx, nz), 10, dt);
    }

    phase.current += dt * (moving ? 8.6 : 1.8);
    body.position.y = moving
      ? Math.abs(Math.sin(phase.current)) * 0.075
      : Math.sin(phase.current) * 0.018;
    body.rotation.z = moving
      ? Math.sin(phase.current) * 0.06
      : Math.sin(phase.current * 0.6) * 0.015;
  });

  return (
    <group
      ref={groupRef}
      position={[spawn.x, 0.05, spawn.z]}
      rotation={[0, spawn.rotation, 0]}
      scale={1.1}
    >
      <group ref={bodyRef}>
        <PopOpGLBLoader url={model.modelUrl} fallback={<PopOpPlaceholder species={model.id} />} />
      </group>

      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.34, 24]} />
        <meshBasicMaterial color="#B98F62" transparent opacity={0.18} />
      </mesh>
    </group>
  );
}