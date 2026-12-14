import ImmersiveCamera from "../immersive/ImmersiveCamera";
import { MOUNTAIN_CAMERA } from "./mountainLayout";

export default function MountainCamera({ targetRef }) {
  return <ImmersiveCamera targetRef={targetRef} offset={MOUNTAIN_CAMERA.offset} lookAt={MOUNTAIN_CAMERA.lookAt} />;
}