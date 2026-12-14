import "./core/threePropBag";
import { Canvas } from "@react-three/fiber";
import { TOWN_SQUARE_GRAPH } from "./districts/townSquare/townSquareWaypoints";
import CameraRig from "./core/CameraRig";
import SunsetLighting from "./core/SunsetLighting";
import { VillageProvider, useVillage } from "./core/VillageContext";
import PopOpCreature from "./entities/PopOpCreature";
import PlaceEnvironment from "./places/PlaceEnvironment";
import TownSquareDistrict from "./districts/townSquare/TownSquareDistrict";
import VillageHUD from "./ui/VillageHUD";

const RESIDENTS = [
  { id: "mimi", name: "Mimi", species: "felin", startNode: "in1" },
  { id: "bolt", name: "Bolt", species: "robot", startNode: "out3" },
  { id: "coco", name: "Coco", species: "dragon", startNode: "in5" },
  { id: "boo", name: "Boo", species: "fantome", startNode: "out7" },
];

function Stage() {
  const { location, setTownHallOpen, setSelected, setPlace } = useVillage();
  const onSquare = location === "square";
  const isImmersive = location === "plage" || location === "foret";

  return (
    <>
      <SunsetLighting />
      {!isImmersive && <CameraRig />}
      {onSquare ? (
        <>
          <TownSquareDistrict
            onSelectTownHall={() => {
              setSelected(null);
              setPlace(null);
              setTownHallOpen(true);
            }}
          />
        </>
      ) : (
        <PlaceEnvironment id={location} />
      )}
    </>
  );
}

function VillageStage() {
  const { setSelected } = useVillage();

  return (
    <div className="village-sky relative h-[100dvh] w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0 village-grain opacity-20" />
      <Canvas
        shadows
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