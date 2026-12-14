import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";

const KEY_VECTORS = {
  KeyW: [0, -1],
  KeyZ: [0, -1],
  ArrowUp: [0, -1],
  KeyS: [0, 1],
  ArrowDown: [0, 1],
  KeyA: [-1, 0],
  KeyQ: [-1, 0],
  ArrowLeft: [-1, 0],
  KeyD: [1, 0],
  ArrowRight: [1, 0],
};

const DRAG_RANGE = 52;

export function useImmersiveControls(joystick) {
  const { gl } = useThree();
  const keys = useRef(new Set());
  const drag = useRef({ x: 0, z: 0, id: null, sx: 0, sy: 0 });
  const vector = useRef({ x: 0, z: 0 });

  useEffect(() => {
    const onDown = (event) => {
      if (!KEY_VECTORS[event.code]) return;
      keys.current.add(event.code);
      if (event.code.startsWith("Arrow")) event.preventDefault();
    };
    const onUp = (event) => keys.current.delete(event.code);
    const onBlur = () => keys.current.clear();

    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  useEffect(() => {
    const element = gl.domElement;

    const onDown = (event) => {
      if (drag.current.id !== null) return;
      drag.current.id = event.pointerId;
      drag.current.sx = event.clientX;
      drag.current.sy = event.clientY;
      drag.current.x = 0;
      drag.current.z = 0;
    };

    const onMove = (event) => {
      if (drag.current.id !== event.pointerId) return;
      const dx = (event.clientX - drag.current.sx) / DRAG_RANGE;
      const dy = (event.clientY - drag.current.sy) / DRAG_RANGE;
      const length = Math.hypot(dx, dy);
      const scale = length > 1 ? 1 / length : 1;
      drag.current.x = dx * scale;
      drag.current.z = dy * scale;
    };

    const onUp = (event) => {
      if (drag.current.id !== event.pointerId) return;
      drag.current.id = null;
      drag.current.x = 0;
      drag.current.z = 0;
    };

    element.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    return () => {
      element.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [gl]);

  useFrame(() => {
    let x = drag.current.x;
    let z = drag.current.z;

    keys.current.forEach((code) => {
      const key = KEY_VECTORS[code];
      if (!key) return;
      x += key[0];
      z += key[1];
    });

    x += joystick.x;
    z += joystick.z;

    const length = Math.hypot(x, z);
    if (length > 1) {
      x /= length;
      z /= length;
    }

    vector.current.x = x;
    vector.current.z = z;
  });

  return vector;
}