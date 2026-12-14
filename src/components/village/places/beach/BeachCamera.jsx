import ImmersiveCamera from "../immersive/ImmersiveCamera";

export default function BeachCamera({ targetRef }) {
  return <ImmersiveCamera targetRef={targetRef} offset={[2.0, 4.4, 6.0]} lookAt={[0, 1.0, 0]} />;
}