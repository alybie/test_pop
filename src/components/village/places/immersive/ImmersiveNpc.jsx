import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import PopOpGLBLoader from "../../entities/PopOpGLBLoader";
import PopOpPlaceholder from "../../entities/PopOpPlaceholder";
import SelectionRing from "../../entities/SelectionRing";
import { SPECIES } from "../../entities/species";
import { dampAngle } from "../../systems/useAutonomousWalk";
import { useImmersiveState } from "./immersiveStore";

const NEAR_DISTANCE = 2.3;

export default function ImmersiveNpc({ playerRef, npc, store }) {
  const groupRef = useRef(null);
  const bodyRef = useRef(null);
  const nearRef = useRef(false);
  const talkingRef = useRef(false);
  const { near, talking } = useImmersiveState(store);
  const model = SPECIES[npc.species];

  useEffect(() => {
    talkingRef.current = talking;
  }, [talking]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.code !== "KeyE" && event.code !== "Space") return;
      if (!nearRef.current || talkingRef.current) return;
      event.preventDefault();
      store.talk(true);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [store]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);
    const player = playerRef.current?.position;

    if (player) {
      const distance = Math.hypot(player.x - group.position.x, player.z - group.position.z);
      const isNear = distance < NEAR_DISTANCE;
      if (isNear !== nearRef.current) {
        nearRef.current = isNear;
        store.set({ near: isNear });
      }
      if (isNear) {
        group.rotation.y = dampAngle(
          group.rotation.y,
          Math.atan2(player.x - group.position.x, player.z - group.position.z),
          4,
          dt
        );
      }
    }

    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.035;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[npc.x, 0.05, npc.z]}
      scale={1.1}
      onClick={(event) => {
        event.stopPropagation();
        if (nearRef.current && !talkingRef.current) store.talk(true);
      }}
      onPointerOver={() => {
        if (nearRef.current) document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <group ref={bodyRef}>
        <PopOpGLBLoader url={model.modelUrl} fallback={<PopOpPlaceholder species={model.id} />} />
      </group>

      <SelectionRing active={near || talking} />

      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.34, 24]} />
        <meshBasicMaterial color="#B98F62" transparent opacity={0.18} />
      </mesh>
    </group>
  );
}