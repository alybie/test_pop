import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ImmersiveCamera({ targetRef, offset = [2.0, 4.4, 6.0], lookAt = [0, 1.0, 0] }) {
  const { camera } = useThree();
  const offsetRef = useRef(new THREE.Vector3(offset[0], offset[1], offset[2]));
  const lookAtRef = useRef(new THREE.Vector3(lookAt[0], lookAt[1], lookAt[2]));
  const desired = useRef(new THREE.Vector3());
  const look = useRef(new THREE.Vector3());
  const smoothLook = useRef(new THREE.Vector3());
  const ready = useRef(false);

  useEffect(() => {
    camera.fov = 42;
    camera.updateProjectionMatrix();
  }, [camera]);

  useFrame((_, delta) => {
    const target = targetRef.current?.position;
    if (!target) return;

    const dt = Math.min(delta, 0.05);
    desired.current.copy(target).add(offsetRef.current);
    look.current.copy(target).add(lookAtRef.current);

    if (!ready.current) {
      camera.position.copy(desired.current);
      smoothLook.current.copy(look.current);
      camera.lookAt(smoothLook.current);
      ready.current = true;
      return;
    }

    camera.position.lerp(desired.current, 1 - Math.exp(-3.2 * dt));
    smoothLook.current.lerp(look.current, 1 - Math.exp(-5 * dt));
    camera.lookAt(smoothLook.current);
  });

  return null;
}