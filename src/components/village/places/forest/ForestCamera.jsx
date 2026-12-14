import ImmersiveCamera from "../immersive/ImmersiveCamera";
import { FOREST_CAMERA } from "./forestLayout";

export default function ForestCamera({ targetRef }) {
  return <ImmersiveCamera targetRef={targetRef} offset={FOREST_CAMERA.offset} lookAt={FOREST_CAMERA.lookAt} />;
}