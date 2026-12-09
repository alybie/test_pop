export default function SunsetLighting() {
  return (
    <>
      <fog attach="fog" args={["#F6C9A4", 44, 82]} />

      {/* Warm sky bounce */}
      <hemisphereLight args={["#FFE6C2", "#C9B6E0", 0.95]} />
      <ambientLight intensity={0.28} color="#FFD9B8" />

      {/* Golden low sun, casting soft long shadows */}
      <directionalLight
        position={[-18, 15, 12]}
        intensity={1.85}
        color="#FFD39A"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-26}
        shadow-camera-right={26}
        shadow-camera-top={26}
        shadow-camera-bottom={-26}
        shadow-camera-near={1}
        shadow-camera-far={90}
        shadow-bias={-0.0007}
        shadow-normalBias={0.03}
      />

      {/* Cool violet fill from the opposite side */}
      <directionalLight position={[16, 9, -14]} intensity={0.32} color="#C9B6E8" />
    </>
  );
}