import ImmersiveCamera from "../immersive/ImmersiveCamera";
import { CAFE_CAMERA } from "./cafeLayout";

export default function CafeCamera({ targetRef }) {
  return <ImmersiveCamera targetRef={targetRef} offset={CAFE_CAMERA.offset} lookAt={CAFE_CAMERA.lookAt} />;
}