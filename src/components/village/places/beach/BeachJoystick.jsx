import ImmersiveJoystick from "../immersive/ImmersiveJoystick";
import { beachStore } from "./beachStore";

export default function BeachJoystick() {
  return <ImmersiveJoystick store={beachStore} />;
}