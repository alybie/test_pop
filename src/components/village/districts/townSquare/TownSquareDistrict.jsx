import DistrictExits from "./DistrictExits";
import Fountain from "./Fountain";
import TownHall from "./TownHall";
import TownSquareProps from "./TownSquareProps";

export default function TownSquareDistrict({ onSelectTownHall }) {
  return (
    <group>
      {/* Pelouse du village */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <circleGeometry args={[32, 64]} />
        <meshStandardMaterial color="#A9CE87" roughness={1} />
      </mesh>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]}>
        <ringGeometry args={[13.2, 19.5, 64]} />
        <meshStandardMaterial color="#B8D899" roughness={1} />
      </mesh>

      {/* Pavés de la place */}
      <mesh receiveShadow position={[0, -0.16, 0]}>
        <cylinderGeometry args={[13.1, 13.35, 0.32, 64]} />
        <meshStandardMaterial color="#E8D4B4" roughness={0.95} />
      </mesh>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={[8.3, 8.75, 64]} />
        <meshStandardMaterial color="#DCC5A2" roughness={1} />
      </mesh>
      {[5.6, 10.9].map((radius) => (
        <mesh key={radius} receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
          <ringGeometry args={[radius, radius + 0.24, 64]} />
          <meshStandardMaterial color="#E1CBAA" roughness={1} />
        </mesh>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.055, 0]}>
        <torusGeometry args={[13.05, 0.13, 8, 64]} />
        <meshStandardMaterial color="#D9C3A0" roughness={0.9} />
      </mesh>

      <Fountain />
      <TownHall onSelect={onSelectTownHall} />
      <TownSquareProps />
      <DistrictExits />
    </group>
  );
}