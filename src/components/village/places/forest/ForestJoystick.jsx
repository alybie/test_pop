import ImmersiveJoystick from "../immersive/ImmersiveJoystick";
import { forestStore } from "./forestStore";

export default function ForestJoystick() {
  return <ImmersiveJoystick store={forestStore} />;
}