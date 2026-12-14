import BeachPlace from "./BeachPlace";
import CafePlace from "./CafePlace";
import ForestPlace from "./ForestPlace";
import MountainPlace from "./MountainPlace";
import BeachPlayer from "./beach/BeachPlayer";
import BeachNpc from "./beach/BeachNpc";
import BeachCamera from "./beach/BeachCamera";
import BeachJoystick from "./beach/BeachJoystick";
import BeachDialogue from "./beach/BeachDialogue";
import ForestPlayer from "./forest/ForestPlayer";
import ForestNpc from "./forest/ForestNpc";
import ForestCamera from "./forest/ForestCamera";
import CafePlayer from "./cafe/CafePlayer";
import CafeNpc from "./cafe/CafeNpc";
import CafeCamera from "./cafe/CafeCamera";
import CafeJoystick from "./cafe/CafeJoystick";
import CafeDialogue from "./cafe/CafeDialogue";
import MountainPlayer from "./mountain/MountainPlayer";
import MountainNpc from "./mountain/MountainNpc";
import MountainCamera from "./mountain/MountainCamera";
import MountainJoystick from "./mountain/MountainJoystick";
import MountainDialogue from "./mountain/MountainDialogue";
import { useRef, useEffect } from "react";
import { beachReset } from "./beach/beachStore";
import { forestReset } from "./forest/forestStore";
import { cafeReset } from "./cafe/cafeStore";
import { mountainReset } from "./mountain/mountainStore";

// Chaque destination est un environnement autonome : son sol, son décor, sa lumière.
const ENVIRONMENTS = {
  cafe: { Model: CafePlace, ground: "#B7CE95", radius: 36, y: -0.06 },
  plage: { Model: BeachPlace, ground: "#EFD9AE", radius: 36, y: -0.2 },
  foret: { Model: ForestPlace, ground: "#8FBF74", radius: 36, y: -0.02 },
  montagne: { Model: MountainPlace, ground: "#A8C08C", radius: 36, y: -0.02 },
};

export default function PlaceEnvironment({ id }) {
  const environment = ENVIRONMENTS[id];
  if (!environment) return null;

  const { Model, ground, radius, y } = environment;
  const isPlage = id === "plage";
  const isForet = id === "foret";
  const isCafe = id === "cafe";
  const isMontagne = id === "montagne";
  const playerRef = useRef(null);

  if (isPlage) {
    useEffect(() => {
      beachReset();
      return () => beachReset();
    }, []);
  }

  if (isForet) {
    useEffect(() => {
      forestReset();
      return () => forestReset();
    }, []);
  }

  if (isCafe) {
    useEffect(() => {
      cafeReset();
      return () => cafeReset();
    }, []);
  }

  if (isMontagne) {
    useEffect(() => {
      mountainReset();
      return () => mountainReset();
    }, []);
  }

  return (
    <group>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]}>
        <circleGeometry args={[radius, 64]} />
        <meshStandardMaterial color={ground} roughness={1} />
      </mesh>
      <Model />
      {isPlage && (
        <>
          <BeachPlayer groupRef={playerRef} />
          <BeachNpc playerRef={playerRef} />
          <BeachCamera targetRef={playerRef} />
        </>
      )}
      {isForet && (
        <>
          <ForestPlayer groupRef={playerRef} />
          <ForestNpc playerRef={playerRef} />
          <ForestCamera targetRef={playerRef} />
        </>
      )}
      {isCafe && (
        <>
          <CafePlayer groupRef={playerRef} />
          <CafeNpc playerRef={playerRef} />
          <CafeCamera targetRef={playerRef} />
        </>
      )}
      {isMontagne && (
        <>
          <MountainPlayer groupRef={playerRef} />
          <MountainNpc playerRef={playerRef} />
          <MountainCamera targetRef={playerRef} />
        </>
      )}
    </group>
  );
}