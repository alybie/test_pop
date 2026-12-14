import ImmersiveJoystick from "../immersive/ImmersiveJoystick";
import { mountainStore } from "./mountainStore";

export default function MountainJoystick() {
  return <ImmersiveJoystick store={mountainStore} />;
}