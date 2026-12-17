import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { PCComponent } from "../data/components";

type Point3 = [number, number, number];

function Fan({
  position,
  tint,
  size = 1,
}: {
  position: Point3;
  tint: string;
  size?: number;
}) {
  const rotor = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (rotor.current) rotor.current.rotation.z -= delta * 2.8;
  });

  return (
    <group position={position} scale={size}>
      <mesh>
        <torusGeometry args={[0.37, 0.045, 12, 56]} />
        <meshStandardMaterial color="#354052" metalness={0.78} roughness={0.24} />
      </mesh>
      <mesh>
        <torusGeometry args={[0.315, 0.018, 8, 48]} />
        <meshStandardMaterial color={tint} emissive={tint} emissiveIntensity={1.35} metalness={0.55} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0, -0.025]}>
        <cylinderGeometry args={[0.31, 0.31, 0.075, 48]} />
        <meshStandardMaterial color="#111a27" metalness={0.35} roughness={0.58} />
      </mesh>
      <group ref={rotor} position={[0, 0, 0.045]}>
        {Array.from({ length: 7 }, (_, index) => {
          const angle = (index / 7) * Math.PI * 2;
          const radius = 0.155;
          return (
            <mesh
              key={index}
              position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}
              rotation={[0, 0, angle + 0.48]}
            >
              <capsuleGeometry args={[0.052, 0.22, 4, 10]} />
              <meshStandardMaterial color="#647187" metalness={0.62} roughness={0.3} />
            </mesh>
          );
        })}
        <mesh>
          <cylinderGeometry args={[0.092, 0.092, 0.105, 32]} />
          <meshStandardMaterial color="#aebbd0" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.055]}>
          <circleGeometry args={[0.052, 32]} />
          <meshStandardMaterial color={tint} emissive={tint} emissiveIntensity={1.8} />
        </mesh>
      </group>
      {[-1, 1].flatMap((x) => [-1, 1].map((y) => (
        <mesh key={x + ":" + y} position={[x * 0.255, y * 0.255, 0.035]}>
          <cylinderGeometry args={[0.022, 0.022, 0.022, 12]} />
          <meshStandardMaterial color="#9aa7b8" metalness={0.9} roughness={0.22} />
        </mesh>
      )))}
    </group>
  );
}

function Cable({ points, color = "#252e3d", radius = 0.035 }: {
  points: Point3[];
  color?: string;
  radius?: number;
}) {
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z))),
    [points]
  );
  return (
    <mesh>
      <tubeGeometry args={[curve, 32, radius, 8, false]} />
      <meshStandardMaterial color={color} metalness={0.18} roughness={0.72} />
    </mesh>
  );
}

function RGBStrip({ position, rotation = [0, 0, 0], length, tint }: {
  position: Point3;
  rotation?: Point3;
  length: number;
  tint: string;
}) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={[length, 0.025, 0.025]} />
      <meshStandardMaterial color={tint} emissive={tint} emissiveIntensity={2.2} />
    </mesh>
  );
}

function PCModel({ accent, caseAccent, gpuInstalled, memoryInstalled, coolerInstalled, cpuInstalled, boardInstalled }: {
  accent: string;
  caseAccent: string;
  gpuInstalled: boolean;
  memoryInstalled: boolean;
  coolerInstalled: boolean;
  cpuInstalled: boolean;
  boardInstalled: boolean;
}) {
  const rig = useRef<THREE.Group>(null!);
  const gpuColor = useMemo(() => new THREE.Color(accent), [accent]);
  const frameColor = useMemo(() => new THREE.Color(caseAccent), [caseAccent]);

  useFrame((state) => {
    if (rig.current) {
      rig.current.rotation.y = -0.24 + Math.sin(state.clock.elapsedTime * 0.22) * 0.045;
      rig.current.position.y = -0.04 + Math.sin(state.clock.elapsedTime * 0.65) * 0.018;
    }
  });

  return (
    <group ref={rig} position={[0, -0.02, 0]} scale={0.91}>
      {/* Chassis: open-frame structure, not a solid placeholder box */}
      <mesh position={[0, 0, -1.12]}>
        <boxGeometry args={[3.18, 4.65, 0.12]} />
        <meshStandardMaterial color="#111925" metalness={0.72} roughness={0.42} />
      </mesh>
      {[-1.59, 1.59].map((x) => (
        <mesh key={"side-" + x} position={[x, 0, 0]} castShadow>
          <boxGeometry args={[0.11, 4.72, 2.35]} />
          <meshStandardMaterial color="#303b4d" metalness={0.88} roughness={0.23} />
        </mesh>
      ))}
      {[-2.31, 2.31].map((y) => (
        <mesh key={"beam-" + y} position={[0, y, 0]}>
          <boxGeometry args={[3.2, 0.12, 2.38]} />
          <meshStandardMaterial color="#354155" metalness={0.86} roughness={0.24} />
        </mesh>
      ))}
      <mesh position={[0, -1.92, -0.05]}>
        <boxGeometry args={[3.0, 0.55, 1.82]} />
        <meshStandardMaterial color="#151e2b" metalness={0.58} roughness={0.44} />
      </mesh>
      <mesh position={[0, -1.92, 0.89]}>
        <boxGeometry args={[2.78, 0.31, 0.055]} />
        <meshStandardMaterial color="#28364a" metalness={0.75} roughness={0.29} />
      </mesh>
      <mesh position={[0, -1.92, 0.93]}>
        <boxGeometry args={[1.18, 0.025, 0.018]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.2} />
      </mesh>

      {/* Motherboard and its I/O, heatsinks and PCIe details */}
      <mesh position={[-0.06, 0.08, -0.43]}>
        <boxGeometry args={[2.75, 4.12, 0.1]} />
        <meshStandardMaterial color={boardInstalled ? "#101c29" : "#28313e"} metalness={0.34} roughness={0.58} />
      </mesh>
      <mesh position={[-0.06, 0.08, -0.365]}>
        <boxGeometry args={[2.55, 3.92, 0.035]} />
        <meshStandardMaterial color="#172738" metalness={0.25} roughness={0.65} />
      </mesh>
      {[-1.05, -0.72, -0.39, -0.06, 0.27, 0.6, 0.93].map((y) => (
        <mesh key={"trace-" + y} position={[0.78, y, -0.335]}>
          <boxGeometry args={[0.63, 0.018, 0.012]} />
          <meshStandardMaterial color="#36534f" metalness={0.35} roughness={0.6} />
        </mesh>
      ))}
      <mesh position={[-1.18, 0.1, -0.25]}>
        <boxGeometry args={[0.22, 3.4, 0.25]} />
        <meshStandardMaterial color="#29384a" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[-0.54, 1.42, -0.15]}>
        <boxGeometry args={[0.74, 0.34, 0.32]} />
        <meshStandardMaterial color="#27374a" metalness={0.84} roughness={0.27} />
      </mesh>
      <mesh position={[0.84, -0.06, -0.15]}>
        <boxGeometry args={[0.27, 1.6, 0.23]} />
        <meshStandardMaterial color="#29374a" metalness={0.82} roughness={0.3} />
      </mesh>
      {[-1.4, -0.5, 0.45, 1.4].map((y) => (
        <mesh key={"slot-" + y} position={[-0.12, y, -0.25]}>
          <boxGeometry args={[1.22, 0.035, 0.09]} />
          <meshStandardMaterial color="#8796a8" metalness={0.88} roughness={0.22} />
        </mesh>
      ))}
      <mesh position={[0.97, 1.52, -0.23]}>
        <boxGeometry args={[0.5, 0.28, 0.17]} />
        <meshStandardMaterial color="#3a495e" metalness={0.8} roughness={0.32} />
      </mesh>

      {/* CPU socket and liquid-cooling pump */}
      <mesh position={[-0.48, 0.83, -0.16]}>
        <boxGeometry args={[0.9, 0.92, 0.12]} />
        <meshStandardMaterial color="#0b111a" metalness={0.56} roughness={0.4} />
      </mesh>
      <mesh position={[-0.48, 0.83, -0.075]}>
        <boxGeometry args={[0.69, 0.69, 0.1]} />
        <meshStandardMaterial color={cpuInstalled ? "#69778a" : "#273343"} metalness={0.92} roughness={0.2} />
      </mesh>
      <mesh position={[-0.48, 0.83, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.16, 48]} />
        <meshStandardMaterial color={coolerInstalled ? "#161f2e" : "#263447"} metalness={0.82} roughness={0.22} />
      </mesh>
      <mesh position={[-0.48, 0.83, 0.115]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.265, 0.025, 10, 48]} />
        <meshStandardMaterial color={coolerInstalled ? accent : "#637084"} emissive={coolerInstalled ? accent : "#263040"} emissiveIntensity={coolerInstalled ? 1.25 : 0.12} />
      </mesh>
      <mesh position={[-0.48, 0.83, 0.13]}>
        <circleGeometry args={[0.22, 48]} />
        <meshStandardMaterial color="#18283a" metalness={0.65} roughness={0.28} emissive="#172f43" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[-0.48, 0.83, 0.145]}>
        <circleGeometry args={[0.055, 32]} />
        <meshBasicMaterial color="#e8efff" />
      </mesh>

      {/* Four individually modelled memory modules */}
      {(memoryInstalled ? [-0.03, 0.3, 0.63, 0.96] : [-0.03, 0.3]).map((x, index) => (
        <group key={"ram-" + index} position={[x, 0.72, 0.02]}>
          <mesh>
            <boxGeometry args={[0.17, 1.2, 0.18]} />
            <meshStandardMaterial color="#202e40" metalness={0.72} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.02, 0.101]}>
            <boxGeometry args={[0.105, 0.88, 0.025]} />
            <meshStandardMaterial color="#273f52" metalness={0.55} roughness={0.33} />
          </mesh>
          <RGBStrip position={[0, 0.51, 0.12]} length={0.12} tint={accent} />
          {[-0.33, -0.12, 0.12, 0.33].map((y) => (
            <mesh key={y} position={[0, y, 0.12]}>
              <boxGeometry args={[0.055, 0.07, 0.018]} />
              <meshStandardMaterial color="#aab5c5" metalness={0.9} roughness={0.2} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Top mounted radiator and twin fans */}
      <mesh position={[-0.12, 1.83, 0.12]}>
        <boxGeometry args={[1.9, 0.38, 0.58]} />
        <meshStandardMaterial color="#1a2433" metalness={0.78} roughness={0.31} />
      </mesh>
      {[-0.62, 0.28].filter(() => coolerInstalled).map((x) => (
        <Fan key={"top-fan-" + x} position={[x, 1.82, 0.48]} tint={accent} size={0.72} />
      ))}
      <Cable
        points={[[-0.48, 0.83, 0.27], [-0.84, 1.12, 0.42], [-0.93, 1.65, 0.42], [-0.67, 1.83, 0.38]]}
        color="#202b3a"
        radius={0.045}
      />
      <Cable
        points={[[-0.32, 0.83, 0.27], [-0.03, 1.12, 0.42], [0.12, 1.62, 0.42], [0.38, 1.83, 0.38]]}
        color="#202b3a"
        radius={0.045}
      />

      {/* Full-length graphics card with triple independent fans */}
      <group position={[-0.06, -0.67, 0.15]}>
        <mesh castShadow>
          <boxGeometry args={[2.65, 0.48, 0.78]} />
          <meshStandardMaterial color="#202b39" metalness={0.78} roughness={0.27} />
        </mesh>
        <mesh position={[0, 0.255, 0.02]}>
          <boxGeometry args={[2.42, 0.045, 0.66]} />
          <meshStandardMaterial color="#37475d" metalness={0.82} roughness={0.26} />
        </mesh>
        <mesh position={[0, -0.01, 0.405]}>
          <boxGeometry args={[2.3, 0.035, 0.025]} />
          <meshStandardMaterial color={gpuInstalled ? accent : "#637084"} emissive={gpuInstalled ? accent : "#263040"} emissiveIntensity={gpuInstalled ? 1.5 : 0.15} />
        </mesh>
        {[-0.82, 0, 0.82].map((x) => (
          <Fan key={"gpu-fan-" + x} position={[x, -0.01, 0.43]} tint={accent} size={0.86} />
        ))}
        <mesh position={[0, -0.03, -0.43]}>
          <boxGeometry args={[2.48, 0.36, 0.075]} />
          <meshStandardMaterial color="#111a26" metalness={0.7} roughness={0.36} />
        </mesh>
        <mesh position={[0, -0.255, 0.02]}>
          <boxGeometry args={[2.45, 0.028, 0.62]} />
          <meshStandardMaterial color="#9aa8b9" metalness={0.9} roughness={0.23} />
        </mesh>
      </group>

      {/* Cable management and power delivery */}
      <Cable points={[[1.27, 1.58, -0.08], [1.32, 1.16, 0.08], [1.3, 0.7, 0.1], [1.26, 0.23, 0.15]]} color="#121a25" radius={0.075} />
      <Cable points={[[1.27, 0.2, 0.15], [1.28, -0.15, 0.15], [1.21, -0.45, 0.32], [1.15, -0.67, 0.42]]} color="#0e151f" radius={0.065} />
      <Cable points={[[0.95, -0.88, 0.23], [1.18, -1.1, 0.45], [1.15, -1.62, 0.42], [0.88, -1.85, 0.4]]} color="#303b4b" radius={0.04} />
      <Cable points={[[0.7, 1.15, 0.14], [1.04, 0.95, 0.3], [1.23, 0.55, 0.35], [1.24, 0.14, 0.32]]} color="#1c2938" radius={0.035} />

      {/* Side intake fans */}
      {[1.18, 0.05, -1.08].map((y) => (
        <Fan key={"intake-" + y} position={[1.28, y, 0.25]} tint={accent} size={0.72} />
      ))}

      {/* Case rails, hardware details, glass and feet */}
      <mesh position={[0, 0, 1.235]}>
        <boxGeometry args={[3.04, 4.4, 0.035]} />
        <meshPhysicalMaterial
          color="#a9c2de"
          transparent
          opacity={0.085}
          roughness={0.12}
          metalness={0.18}
          transmission={0.3}
          thickness={0.08}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 0, 1.257]}>
        <boxGeometry args={[2.96, 4.32, 0.018]} />
        <meshBasicMaterial color="#9fb4d0" transparent opacity={0.08} wireframe />
      </mesh>
      <mesh position={[1.53, 0, 1.18]}>
        <boxGeometry args={[0.035, 4.2, 0.035]} />
        <meshStandardMaterial color={caseAccent} metalness={0.82} roughness={0.24} emissive={caseAccent} emissiveIntensity={0.18} />
      </mesh>
      {[-1, 1].flatMap((x) => [-1, 1].map((y) => (
        <mesh key={"glass-bolt-" + x + ":" + y} position={[x * 1.43, y * 2.08, 1.28]}>
          <cylinderGeometry args={[0.045, 0.045, 0.035, 20]} />
          <meshStandardMaterial color="#b4c0d0" metalness={0.95} roughness={0.18} />
        </mesh>
      )))}
      {[-1, 1].flatMap((x) => [-1, 1].map((z) => (
        <group key={"foot-" + x + ":" + z} position={[x * 1.27, -2.43, z * 0.82]}>
          <mesh>
            <boxGeometry args={[0.42, 0.15, 0.38]} />
            <meshStandardMaterial color="#101722" metalness={0.5} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.075, 0]}>
            <boxGeometry args={[0.35, 0.035, 0.31]} />
            <meshStandardMaterial color="#05080d" roughness={0.9} />
          </mesh>
        </group>
      )))}
      <RGBStrip position={[-1.52, -1.78, 0.98]} length={0.5} tint={accent} />
      <RGBStrip position={[-1.52, 1.82, 0.98]} length={0.5} tint={accent} />
    </group>
  );
}

function PCPreview({
  gpu,
  pcCase,
  cpu,
  memory,
  cooler,
  motherboard,
}: {
  gpu?: PCComponent;
  pcCase?: PCComponent;
  cpu?: PCComponent;
  memory?: PCComponent;
  cooler?: PCComponent;
  motherboard?: PCComponent;
}) {
  const accent = gpu?.accent ?? "#8e7bff";
  const caseAccent = pcCase?.accent ?? "#52647f";

  return (
    <div className="pc-canvas">
      <div className="canvas-glow" />
      <div className="canvas-label"><span className="live-dot" /> LIVE HARDWARE RENDER</div>
      <div className="canvas-controls"><span>DRAG · ROTATE</span><span>SCROLL · ZOOM</span><span>3D SHOWCASE</span></div>
      <Canvas
        camera={{ position: [6.9, 4.25, 7.6], fov: 31 }}
        dpr={[1, 1.65]}
        shadows
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#111724"]} />
        <fog attach="fog" args={["#111724", 10, 22]} />
        <hemisphereLight args={["#dce8ff", "#192132", 1.35]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 8, 6]} intensity={2.7} castShadow shadow-mapSize={[1024, 1024]} />
        <directionalLight position={[-5, 2, -4]} intensity={1.8} color="#8c9fff" />
        <pointLight position={[2.8, 0.5, 3.6]} color={accent} intensity={34} distance={8} />
        <pointLight position={[-3.4, -1, 1.8]} color="#4d9dff" intensity={18} distance={8} />
        <PCModel
          accent={accent}
          caseAccent={caseAccent}
          gpuInstalled={Boolean(gpu)}
          memoryInstalled={Boolean(memory)}
          coolerInstalled={Boolean(cooler)}
          cpuInstalled={Boolean(cpu)}
          boardInstalled={Boolean(motherboard)}
        />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.47, 0]}>
          <planeGeometry args={[200, 200]} />
          <meshStandardMaterial color="#111724" metalness={0.2} roughness={0.88} />
        </mesh>
        <ContactShadows position={[0, -2.44, 0]} opacity={0.42} scale={7.5} blur={2.8} far={4.5} />
        <OrbitControls
          makeDefault
          enablePan={false}
          enableDamping
          dampingFactor={0.07}
          minDistance={6.2}
          maxDistance={11}
          minPolarAngle={0.42}
          maxPolarAngle={2.25}
          autoRotate
          autoRotateSpeed={0.42}
        />
      </Canvas>
      <div className="canvas-caption">
        <div>
          <span className="eyebrow">INSTALLED HARDWARE</span>
          <strong>{gpu?.name ?? "GPU NOT SELECTED"}</strong>
          <span className="canvas-secondary">{cpu?.name ?? "CPU NOT SELECTED"} · {memory?.name ?? "RAM NOT SELECTED"}</span>
        </div>
        <div className="canvas-caption-right">
          <span className="model-tag">{pcCase?.name ?? "CASE NOT SELECTED"}</span>
          <span className="model-tag">{cooler?.name ?? "AIR / LIQUID COOLING"}</span>
          <span className="model-tag">{motherboard?.name ?? "MOTHERBOARD"}</span>
        </div>
      </div>
    </div>
  );
}

export default PCPreview;
