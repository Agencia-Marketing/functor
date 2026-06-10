"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Sparkles, MeshTransmissionMaterial } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

export type Scene3DVariant = "rings" | "lens" | "discs";

/* Continuous slow auto-rotation */
function Spinner({
  speed = 0.2,
  children,
}: {
  speed?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, delta) => {
    ref.current.rotation.y += delta * speed;
    ref.current.rotation.z += delta * speed * 0.25;
  });
  return <group ref={ref}>{children}</group>;
}

/* Subtle parallax: tilt the whole object toward the pointer */
function Parallax({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state) => {
    ref.current.rotation.y = THREE.MathUtils.lerp(
      ref.current.rotation.y,
      state.pointer.x * 0.35,
      0.05
    );
    ref.current.rotation.x = THREE.MathUtils.lerp(
      ref.current.rotation.x,
      -state.pointer.y * 0.35,
      0.05
    );
  });
  return <group ref={ref}>{children}</group>;
}

const glassProps = {
  thickness: 0.6,
  roughness: 0.08,
  transmission: 1,
  ior: 1.4,
  chromaticAberration: 0.04,
  backside: true,
  samples: 4,
  resolution: 256,
  color: "#eaf0ff",
} as const;

/* Interlocking chrome rings — hero */
function Rings() {
  return (
    <Spinner speed={0.28}>
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.45, 0.42, 48, 140]} />
        <meshStandardMaterial color="#eef2fb" metalness={1} roughness={0.08} envMapIntensity={1.5} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2.2, Math.PI / 3]}>
        <torusGeometry args={[1.45, 0.42, 48, 140]} />
        <meshStandardMaterial color="#cdd6ea" metalness={1} roughness={0.14} envMapIntensity={1.5} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.92, 48, 48]} />
        <meshStandardMaterial
          color="#0b1330"
          metalness={0.6}
          roughness={0.25}
          emissive="#2f5fff"
          emissiveIntensity={0.55}
        />
      </mesh>
    </Spinner>
  );
}

/* Glass lens disc — servicios */
function Lens() {
  return (
    <Spinner speed={0.16}>
      <mesh rotation={[Math.PI / 2.7, 0, Math.PI / 9]} scale={[1.7, 0.55, 1.7]}>
        <sphereGeometry args={[1.35, 64, 64]} />
        <MeshTransmissionMaterial {...glassProps} thickness={0.9} />
      </mesh>
      <mesh rotation={[Math.PI / 2.7, 0, Math.PI / 9]} scale={[1.72, 0.56, 1.72]}>
        <torusGeometry args={[1.35, 0.03, 24, 120]} />
        <meshStandardMaterial color="#ffffff" metalness={1} roughness={0.1} envMapIntensity={1.6} />
      </mesh>
    </Spinner>
  );
}

/* Stacked glass discs — metodología / contacto */
function Discs() {
  return (
    <group rotation={[0.15, 0, 0.05]}>
      <Spinner speed={0.14}>
        {[0, 1, 2].map((i) => {
          const r = 1.4 - i * 0.18;
          return (
            <group key={i} position={[0, 0.95 - i * 0.95, 0]}>
              <mesh scale={[r, 1, r]}>
                <cylinderGeometry args={[1, 1, 0.16, 72]} />
                <MeshTransmissionMaterial {...glassProps} />
              </mesh>
              <mesh position={[0, -0.09, 0]} scale={[r, 1, r]}>
                <torusGeometry args={[1, 0.025, 20, 96]} />
                <meshStandardMaterial color="#dfe7ff" metalness={1} roughness={0.12} envMapIntensity={1.5} />
              </mesh>
            </group>
          );
        })}
      </Spinner>
    </group>
  );
}

function Model({ variant }: { variant: Scene3DVariant }) {
  if (variant === "rings") return <Rings />;
  if (variant === "lens") return <Lens />;
  return <Discs />;
}

export default function Scene3D({ variant = "rings" }: { variant?: Scene3DVariant }) {
  const [lowPerf, setLowPerf] = useState(false);

  useEffect(() => {
    const small = window.matchMedia("(max-width: 768px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setLowPerf(small || reduced);
  }, []);

  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 6], fov: 45 }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 6, 4]} intensity={1.2} />
      <pointLight position={[-4, -2, 3]} intensity={40} color="#2f5fff" />
      <pointLight position={[3, 3, -4]} intensity={20} color="#ffffff" />

      <Suspense fallback={null}>
        <Parallax>
          <Model variant={variant} />
        </Parallax>
        <Sparkles
          count={lowPerf ? 24 : 70}
          scale={7}
          size={2.4}
          speed={0.35}
          opacity={0.7}
          color="#9db4ff"
        />
        <Environment preset="studio" resolution={256} />
      </Suspense>

      {!lowPerf && (
        <EffectComposer>
          <Bloom intensity={0.55} luminanceThreshold={0.55} luminanceSmoothing={0.2} mipmapBlur />
        </EffectComposer>
      )}
    </Canvas>
  );
}
