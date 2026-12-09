import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { useVillage } from "../core/VillageContext";
import { dampAngle, useAutonomousWalk } from "../systems/useAutonomousWalk";
import PopOpGLBLoader from "./PopOpGLBLoader";
import PopOpPlaceholder from "./PopOpPlaceholder";
import SelectionRing from "./SelectionRing";
import { SPECIES } from "./species";

export default function PopOpCreature({ resident, graph }) {
  const { selected, setSelected } = useVillage();
  const isSelected = selected?.id === resident.id;
  const { camera } = useThree();
  const innerRef = useRef(null);
  const hop = useRef(0);
  const wasSelected = useRef(false);
  const { groupRef, motion } = useAutonomousWalk({
    graph,
    startNode: resident.startNode,
    paused: isSelected,
  });

  // Petit saut de bienvenue au moment de la sélection
  useEffect(() => {
    if (isSelected && !wasSelected.current) hop.current = 1;
    wasSelected.current = isSelected;
  }, [isSelected]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    const inner = innerRef.current;
    if (!group || !inner) return;

    const dt = Math.min(delta, 0.05);
    const walking = motion.current.state === "walk";
    const phase = motion.current.phase;

    if (hop.current > 0) hop.current = Math.max(0, hop.current - dt * 2.2);
    const hopArc = hop.current > 0 ? Math.sin((1 - hop.current) * Math.PI) : 0;

    const step = walking
      ? Math.abs(Math.sin(phase * 8)) * 0.07
      : Math.sin(phase * 1.6) * 0.022;

    inner.position.y = step + hopArc * 0.26;
    inner.scale.setScalar(1 + hopArc * 0.07);
    inner.rotation.z = walking ? Math.sin(phase * 8) * 0.05 : Math.sin(phase * 1.1) * 0.015;

    if (isSelected) {
      const facing = Math.atan2(
        camera.position.x - group.position.x,
        camera.position.z - group.position.z
      );
      group.rotation.y = dampAngle(group.rotation.y, facing, 5, dt);
    }
  });

  const handleSelect = (event) => {
    event.stopPropagation();
    setSelected(
      isSelected
        ? null
        : { id: resident.id, name: resident.name, species: resident.species }
    );
  };

  const species = SPECIES[resident.species];

  return (
    <group
      ref={groupRef}
      onClick={handleSelect}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <group ref={innerRef}>
        <PopOpGLBLoader
          url={species.modelUrl}
          fallback={<PopOpPlaceholder species={resident.species} />}
        />
      </group>
      <SelectionRing active={isSelected} />
    </group>
  );
}