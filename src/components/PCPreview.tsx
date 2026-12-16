import { useRef as useThreeRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type * as THREE from "three";
import type { PCComponent } from "../data/components";

function FanUnit({ x, y, z, tint }: { x: number; y: number; z: number; tint: string }) {
  return (
    <group position={[x, y, z]}>
      <mesh>
        <torusGeometry args={[0.39, 0.055, 12, 48]} />
        <meshStandardMaterial color={tint} metalness={0.75} roughness={0.25} emissive={tint} emissiveIntensity={0.24} />
      </mesh>
      <mesh>
        <circleGeometry args={[0.31, 48]} />
        <meshStandardMaterial color="#101724" metalness={0.3} roughness={0.48} />
      </mesh>
      <mesh>
        <circleGeometry args={[0.095, 32]} />
        <meshStandardMaterial color={tint} emissive={tint} emissiveIntensity={0.55} />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((blade) => (
        <mesh key={blade} rotation={[0, 0, (blade * Math.PI) / 3]} position={[0, 0, 0.018]}>
          <boxGeometry args={[0.095, 0.27, 0.025]} />
          <meshStandardMaterial color="#263448" metalness={0.55} roughness={0.36} />
        </mesh>
      ))}
    </group>
  );
}

function PCModel({ accent }: { accent: string }) {
  const rig = useThreeRef<THREE.Group>(null!);
  useFrame((state) => {
    if (rig.current) rig.current.rotation.y = -0.22 + Math.sin(state.clock.elapsedTime * 0.24) * 0.12;
  });

  return (
    <group ref={rig} position={[0, -0.04, 0]}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.8, 4.45, 2.1]} />
        <meshStandardMaterial color="#141b28" metalness={0.72} roughness={0.32} />
      </mesh>
      <mesh position={[0, 0, 1.075]}>
        <boxGeometry args={[2.62, 4.25, 0.035]} />
        <meshPhysicalMaterial color="#7894b5" transparent opacity={0.15} roughness={0.08} metalness={0.25} />
      </mesh>
      <mesh position={[0, 0, -1.08]}>
        <boxGeometry args={[2.58, 4.22, 0.045]} />
        <meshStandardMaterial color="#0a101a" metalness={0.3} roughness={0.7} />
      </mesh>
      <mesh position={[0.02, 0.02, 0.89]}>
        <boxGeometry args={[1.8, 3.65, 0.09]} />
        <meshStandardMaterial color="#202b3c" metalness={0.48} roughness={0.52} />
      </mesh>
      <mesh position={[0.02, 0.12, 0.98]}>
        <boxGeometry args={[0.85, 1.8, 0.16]} />
        <meshStandardMaterial color={accent} metalness={0.55} roughness={0.38} />
      </mesh>
      <mesh position={[0.02, -0.85, 0.93]}>
        <boxGeometry args={[1.6, 0.44, 0.34]} />
        <meshStandardMaterial color="#313e53" metalness={0.82} roughness={0.28} />
      </mesh>
      <mesh position={[0.02, -0.85, 1.12]}>
        <boxGeometry args={[1.38, 0.055, 0.018]} />
        <meshStandardMaterial color="#8bb4ff" emissive="#6192ff" emissiveIntensity={1.6} />
      </mesh>
      <mesh position={[-0.65, 0.82, 0.98]}>
        <boxGeometry args={[0.22, 1.08, 0.18]} />
        <meshStandardMaterial color="#d0d8e6" metalness={0.7} roughness={0.28} />
      </mesh>
      <mesh position={[-0.28, 0.82, 0.98]}>
        <boxGeometry args={[0.22, 1.08, 0.18]} />
        <meshStandardMaterial color="#d0d8e6" metalness={0.7} roughness={0.28} />
      </mesh>
      <FanUnit x={0.77} y={1.25} z={0.99} tint={accent} />
      <FanUnit x={0.77} y={0.06} z={0.99} tint={accent} />
      <FanUnit x={0.77} y={-1.13} z={0.99} tint={accent} />
      <mesh position={[0.02, 1.65, 0.91]}>
        <boxGeometry args={[1.55, 0.16, 0.28]} />
        <meshStandardMaterial color="#313d51" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0.02, 1.65, 1.07]}>
        <boxGeometry args={[1.24, 0.06, 0.025]} />
        <meshStandardMaterial color="#8e7bff" emissive="#8e7bff" emissiveIntensity={1.4} />
      </mesh>
      <mesh position={[-1.385, 0, 0]}>
        <boxGeometry args={[0.035, 4.38, 1.98]} />
        <meshStandardMaterial color="#65738a" metalness={0.85} roughness={0.24} />
      </mesh>
      <mesh position={[1.385, 0, 0]}>
        <boxGeometry args={[0.035, 4.38, 1.98]} />
        <meshStandardMaterial color="#65738a" metalness={0.85} roughness={0.24} />
      </mesh>
      <mesh position={[0, -2.22, 0]}>
        <boxGeometry args={[2.78, 0.08, 2.08]} />
        <meshStandardMaterial color="#273448" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 2.22, 0]}>
        <boxGeometry args={[2.78, 0.08, 2.08]} />
        <meshStandardMaterial color="#273448" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

function PCPreview({ gpu, pcCase }: { gpu?: PCComponent; pcCase?: PCComponent }) {
  const accent = gpu?.accent ?? "#8e7bff";
  return (
    <div className="pc-canvas">
      <div className="canvas-glow" />
      <div className="canvas-label"><span className="live-dot" /> LIVE 3D PREVIEW</div>
      <Canvas camera={{ position: [5.1, 3.2, 6.5], fov: 34 }} dpr={[1, 1.7]}>
        <ambientLight intensity={1.25} />
        <directionalLight position={[4, 7, 5]} intensity={2.2} />
        <pointLight position={[-4, 1, 2]} color="#7770ff" intensity={14} distance={11} />
        <pointLight position={[3, -1, -3]} color="#4d9dff" intensity={11} distance={10} />
        <PCModel accent={accent} />
        <OrbitControls enablePan={false} minDistance={5.5} maxDistance={10} minPolarAngle={0.55} maxPolarAngle={2.15} />
      </Canvas>
      <div className="canvas-controls"><span>DRAG TO ROTATE</span><span>SCROLL TO ZOOM</span></div>
      <div className="canvas-caption">
        <div><span className="eyebrow">INSTALLED GRAPHICS</span><strong>{gpu?.name ?? "GPU NOT SELECTED"}</strong></div>
        <span className="model-tag">{pcCase?.name ?? "CASE NOT SELECTED"}</span>
      </div>
    </div>
  );
}


export default PCPreview;
