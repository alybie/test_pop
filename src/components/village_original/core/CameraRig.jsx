import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useVillage } from "./VillageContext";

const CENTER = new THREE.Vector3(0, 0.8, -1.5);
const DIRECTION = new THREE.Vector3(0.8, 1.05, 0.8).normalize();
const LIMIT_X = 8;
const LIMIT_Z = 7;

export default function CameraRig() {
  const controls = useRef(null);
  const { camera, size } = useThree();
  const { recenterTick } = useVillage();
  const animating = useRef(false);
  const placed = useRef(false);

  // One-shot framing that adapts to the viewport (portrait screens pull back)
  useEffect(() => {
    if (placed.current || !size.width || !size.height) return;
    placed.current = true;
    const aspect = size.width / Math.max(size.height, 1);
    const portrait = aspect < 0.85;
    const distance = portrait ? 48 : 36;
    camera.fov = portrait ? 46 : 38;
    camera.updateProjectionMatrix();
    camera.position.copy(CENTER).add(DIRECTION.clone().multiplyScalar(distance));
    camera.lookAt(CENTER);
    if (controls.current) {
      controls.current.target.copy(CENTER);
      controls.current.update();
    }
  }, [camera, size]);

  useEffect(() => {
    if (recenterTick > 0) animating.current = true;
  }, [recenterTick]);

  useFrame(() => {
    const orbit = controls.current;
    if (!orbit) return;

    if (animating.current) {
      const offset = camera.position.clone().sub(orbit.target);
      const distance = offset.length();
      const direction = offset.normalize();
      orbit.target.lerp(CENTER, 0.1);
      camera.position.copy(orbit.target).add(direction.multiplyScalar(distance));
      if (orbit.target.distanceTo(CENTER) < 0.04) {
        orbit.target.copy(CENTER);
        animating.current = false;
      }
    }

    orbit.target.x = THREE.MathUtils.clamp(orbit.target.x, -LIMIT_X, LIMIT_X);
    orbit.target.z = THREE.MathUtils.clamp(orbit.target.z, -LIMIT_Z, LIMIT_Z);
    orbit.target.y = CENTER.y;
    orbit.update();
  });

  // L'éditeur visuel n'instrumente pas un élément qui porte déjà data-source-location.
  // Sans cette marque, ses attributs data-* atterrissent sur les contrôles (un objet qui
  // n'est pas un objet three) et font planter react-three-fiber au montage.
  return (
    <OrbitControls
      data-source-location=""
      ref={controls}
      makeDefault
      enableRotate={false}
      enableDamping
      dampingFactor={0.08}
      panSpeed={0.9}
      zoomSpeed={0.8}
      minDistance={18}
      maxDistance={58}
      screenSpacePanning={false}
      mouseButtons={{ LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN }}
      touches={{ ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_PAN }}
    />
  );
}