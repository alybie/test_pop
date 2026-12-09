import { DragonShape, FelinShape, GhostShape, RobotShape } from "./PopOpShapes";

const SHAPES = {
  felin: FelinShape,
  robot: RobotShape,
  dragon: DragonShape,
  fantome: GhostShape,
};

/**
 * Placeholder doux affiché tant que le GLB officiel de l'espèce n'est pas fourni.
 */
export default function PopOpPlaceholder({ species }) {
  const Shape = SHAPES[species] || FelinShape;
  return (
    <group scale={1.3}>
      <Shape />
    </group>
  );
}