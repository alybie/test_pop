import { Canvas } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Fog } from "three";
import testTreeGlb from "@/assets/3D/test_tree.glb?url";

function TestTree() {
  const { scene } = useGLTF(testTreeGlb);
  return <primitive object={scene.clone()} position={[2, 0, 0]} scale={2} />;
}

export default function TestLight() {
  return (
    <div style={{ width: "100vw", height: "100vh", background: "#1a1a2e" }}>
      <Canvas
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [20, 24, 24], fov: 38, near: 1, far: 140 }}
        style={{ width: "100%", height: "100%" }}
      >
        <fog attach="fog" args={["#F6C9A4", 44, 82]} />
        <hemisphereLight args={["#FFE6C2", "#C9B6E0", 0.95]} />
        <ambientLight color="#FFD9B8" intensity={0.28} />
        <directionalLight position={[-18, 15, 12]} color="#FFD39A" intensity={1.85} />
        <directionalLight position={[16, 9, -14]} color="#C9B6E8" intensity={0.32} />
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#FF00FF" />
        </mesh>
        <TestTree />
      </Canvas>
    </div>
  );
}