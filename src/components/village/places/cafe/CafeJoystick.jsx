import ImmersiveJoystick from "../immersive/ImmersiveJoystick";
import { cafeStore } from "./cafeStore";

export default function CafeJoystick() {
  return <ImmersiveJoystick store={cafeStore} />;
}