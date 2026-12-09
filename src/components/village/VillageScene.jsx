import "./core/threePropBag";
import { Canvas } from "@react-three/fiber";
import { TOWN_SQUARE_GRAPH } from "./districts/townSquare/townSquareWaypoints";
import CameraRig from "./core/CameraRig";
import SunsetLighting from "./core/SunsetLighting";
import { VillageProvider, useVillage } from "./core/VillageContext";
import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import * as THREE from "three";
import PopOpCreature from "./entities/PopOpCreature";
import TownSquareDistrict from "./districts/townSquare/TownSquareDistrict";
import VillageHUD from "./ui/VillageHUD";

const RESIDENTS = [
  { id: "mimi", name: "Mimi", species: "felin", startNode: "in1" },
  { id: "bolt", name: "Bolt", species: "robot", startNode: "out3" },
  { id: "coco", name: "Coco", species: "dragon", startNode: "in5" },
  { id: "boo", name: "Boo", species: "fantome", startNode: "out7" },
];

function DiagLogger() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const names = { 0: "NoToneMapping", 1: "LinearToneMapping", 2: "ReinhardToneMapping", 3: "CineonToneMapping", 4: "ACESFilmicToneMapping", 5: "AgXToneMapping", 6: "NeutralToneMapping" };
    console.log("=== DIAG RENDERER ===");
    console.log("toneMapping:", gl.toneMapping, names[gl.toneMapping]);
    console.log("toneMappingExposure:", gl.toneMappingExposure);
    console.log("outputColorSpace:", gl.outputColorSpace);
    console.log("contextAttrs:", gl.getContext().getContextAttributes());
    console.log("render calls:", gl.info.render.calls, "frames:", gl.info.render.frame);
    console.log("=== DIAG LIGHTS ===");
    scene.traverse((o) => {
      if (o.isLight) {
        console.log(o.type, "intensity=" + o.intensity, "color=" + (o.color ? o.color.getHexString() : "n/a"), "visible=" + o.visible, "pos=" + (o.position ? o.position.toArray().join(",") : "n/a"), "parent=" + (o.parent ? o.parent.type + (o.parent.name ? ":" + o.parent.name : "") : "null"));
      }
    });
    console.log("=== DIAG CUBES ===");
    scene.traverse((o) => {
      if (o.isMesh && o.geometry && o.geometry.type === "BoxGeometry" && o.material && o.material.color && o.material.color.getHexString() === "ff00ff") {
        console.log("cube", o.position.toArray().join(","), "material=" + o.material.type, "color=" + o.material.color.getHexString(), "roughness=" + (o.material.roughness ?? "n/a"), "metalness=" + (o.material.metalness ?? "n/a"));
      }
    });
  }, [gl, scene]);
  return null;
}

function Stage() {
  const { setTownHallOpen } = useVillage();

  return (
    <>
      <SunsetLighting />
      <CameraRig />
      <DiagLogger />
      <TownSquareDistrict onSelectTownHall={() => setTownHallOpen(true)} />
      {RESIDENTS.map((resident) => (
        <PopOpCreature key={resident.id} resident={resident} graph={TOWN_SQUARE_GRAPH} />
      ))}
    </>
  );
}

function VillageStage() {
  const { setSelected } = useVillage();

  return (
    <div className="village-sky relative h-[100dvh] w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0 village-grain opacity-20" />
      <Canvas
        // shadows (temporairement désactivé - test 1)
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [20, 24, 24], fov: 38, near: 1, far: 140 }}
        onPointerMissed={() => setSelected(null)}
      >
        <Stage />
      </Canvas>
      <VillageHUD />
    </div>
  );
}

export default function VillageScene() {
  return (
    <VillageProvider>
      <VillageStage />
    </VillageProvider>
  );
}