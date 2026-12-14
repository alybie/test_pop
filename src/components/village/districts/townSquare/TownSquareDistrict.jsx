import { RoundedBox } from "@react-three/drei";
import AccessBuildings from "./access/AccessBuildings";
import DistrictExits from "./DistrictExits";
import Fountain from "./Fountain";
import TownHall from "./TownHall";
import TownSquareProps from "./TownSquareProps";

const PLAZA_RADIUS = 8;
const PLAZA_Z = 0.2;
const CURB_RADIUS = PLAZA_RADIUS + 0.12;
const CURB_SEGMENTS = 36;
const PATH_ANGLES = [87.2, 148.7, 218.4, 331.5];

// Bordure basse en pierre, ouverte à chaque entrée de chemin.
function PlazaCurb() {
  const arc = (Math.PI * 2 * CURB_RADIUS) / CURB_SEGMENTS;

  return (
    <group>
      {Array.from({ length: CURB_SEGMENTS }).map((_, index) => {
        const angle = (index / CURB_SEGMENTS) * 360;
        const nearPath = PATH_ANGLES.some(
          (pathAngle) => Math.abs((((angle - pathAngle) % 360) + 540) % 360 - 180) > 164
        );
        if (nearPath) return null;

        const rad = (angle * Math.PI) / 180;
        return (
          <mesh
            key={angle}
            position={[Math.cos(rad) * CURB_RADIUS, 0.05, Math.sin(rad) * CURB_RADIUS]}
            rotation={[0, Math.PI / 2 - rad, 0]}
            receiveShadow
          >
            <boxGeometry args={[arc * 0.94, 0.16, 0.3]} />
            <meshStandardMaterial color="#D9C3A0" roughness={0.95} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function TownSquareDistrict({ onSelectTownHall }) {
  return (
    <group>
      {/* Pelouse du village */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]}>
        <circleGeometry args={[26, 64]} />
        <meshStandardMaterial color="#A9CE87" roughness={1} />
      </mesh>

      {/* Place pavée */}
      <mesh receiveShadow position={[0, -0.16, PLAZA_Z]}>
        <cylinderGeometry args={[PLAZA_RADIUS, PLAZA_RADIUS + 0.22, 0.32, 64]} />
        <meshStandardMaterial color="#E8D4B4" roughness={0.95} />
      </mesh>

      {/* Parvis de l'Hôtel de Ville */}
      <RoundedBox args={[11.2, 0.32, 8.2]} radius={0.1} smoothness={3} position={[0, -0.16, -4.4]} receiveShadow>
        <meshStandardMaterial color="#E8D4B4" roughness={0.95} />
      </RoundedBox>

      {/* Incrustations de pavage */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, PLAZA_Z]}>
        <ringGeometry args={[5.0, 5.32, 64]} />
        <meshStandardMaterial color="#DCC5A2" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, PLAZA_Z]}>
        <ringGeometry args={[3.15, 3.42, 64]} />
        <meshStandardMaterial color="#DCC5A2" roughness={1} />
      </mesh>

      <PlazaCurb />
      <Fountain />
      <TownHall onSelect={onSelectTownHall} />
      <TownSquareProps />
      <DistrictExits />
      <AccessBuildings />
    </group>
  );
}