import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export function dampAngle(current, target, lambda, dt) {
  let diff = target - current;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * (1 - Math.exp(-lambda * dt));
}

/**
 * Brique générique : promenade autonome le long d'un graphe de waypoints.
 * Marche douce, rotation progressive, pause cozy entre deux destinations.
 */
export function useAutonomousWalk({ graph, startNode, paused = false, speed = 1.15 }) {
  const groupRef = useRef(null);
  const motion = useRef({ state: "idle", phase: 0 });
  const current = useRef(startNode);
  const previous = useRef(null);
  const target = useRef(startNode);
  const wait = useRef(1.5 + Math.random() * 2.5);
  const placed = useRef(false);
  const resume = useRef(0);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);
    motion.current.phase += dt;

    if (!placed.current) {
      const start = graph[current.current];
      if (start) group.position.set(start.position[0], 0, start.position[2]);
      placed.current = true;
    }

    // Sélection : la créature s'immobilise, puis repart en douceur après un court répit
    if (paused) {
      motion.current.state = "idle";
      resume.current = 1.1;
      return;
    }

    if (resume.current > 0) {
      resume.current -= dt;
      return;
    }

    if (motion.current.state === "walk") {
      const destination = graph[target.current];
      if (!destination) {
        motion.current.state = "idle";
        return;
      }
      const dx = destination.position[0] - group.position.x;
      const dz = destination.position[2] - group.position.z;
      const distance = Math.hypot(dx, dz);

      if (distance < 0.1) {
        current.current = target.current;
        motion.current.state = "idle";
        wait.current = 2.5 + Math.random() * 5;
      } else {
        const nx = dx / distance;
        const nz = dz / distance;
        group.position.x += nx * speed * dt;
        group.position.z += nz * speed * dt;
        group.rotation.y = dampAngle(group.rotation.y, Math.atan2(nx, nz), 6, dt);
      }
      return;
    }

    wait.current -= dt;
    if (wait.current > 0) return;

    const node = graph[current.current];
    const options = node ? node.links.filter((id) => id !== previous.current) : [];
    const pool = options.length ? options : node ? node.links : [];
    if (!pool.length) {
      wait.current = 2;
      return;
    }
    previous.current = current.current;
    target.current = pool[Math.floor(Math.random() * pool.length)];
    motion.current.state = "walk";
  });

  return { groupRef, motion };
}