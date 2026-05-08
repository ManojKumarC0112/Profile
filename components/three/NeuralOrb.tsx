"use client";
import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere, Float } from "@react-three/drei";
import * as THREE from "three";

/** Reduced-intensity orb so typography stays dominant */
function OrbCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { mouse } = useThree();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      mouse.y * 0.15,   // reduced from 0.3
      0.03              // slower lerp = smoother
    );
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      mouse.x * 0.15 + t * 0.06, // slower rotation
      0.03
    );
  });

  return (
    <Float speed={1.0} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        {/* Core orb — darker & less saturated */}
        <Sphere args={[1.4, 128, 128]}>
          <MeshDistortMaterial
            color="#0d1f4a"           // darker navy
            attach="material"
            distort={0.35}            // reduced from 0.45
            speed={1.8}
            roughness={0.1}
            metalness={0.7}
            emissive="#050f2a"
            emissiveIntensity={0.2}   // reduced from 0.4
            transparent
            opacity={0.85}            // slightly transparent
          />
        </Sphere>

        {/* Outer wireframe — very subtle */}
        <Sphere args={[1.85, 32, 32]}>
          <meshBasicMaterial color="#2563eb" wireframe transparent opacity={0.03} />
        </Sphere>

        {/* Second ring — barely visible */}
        <Sphere args={[2.4, 16, 16]}>
          <meshBasicMaterial color="#7c3aed" wireframe transparent opacity={0.015} />
        </Sphere>
      </mesh>
    </Float>
  );
}

function OrbitRing({ radius, speed, color, opacity }: { radius: number; speed: number; color: string; opacity: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = state.clock.elapsedTime * speed;
    ref.current.rotation.x = Math.PI / 2.5 + Math.sin(state.clock.elapsedTime * 0.2) * 0.08;
  });

  const curve = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0));
    }
    return pts;
  }, [radius]);

  return (
    <mesh ref={ref}>
      <tubeGeometry args={[new THREE.CatmullRomCurve3(curve, true), 128, 0.003, 8, true]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  );
}

function NeuralLines() {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();

  const { geometry } = useMemo(() => {
    const positions: number[] = [];
    for (let i = 0; i < 18; i++) {
      positions.push(
        (Math.random() - 0.5) * 7,
        (Math.random() - 0.5) * 7,
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 7,
        (Math.random() - 0.5) * 7,
        (Math.random() - 0.5) * 3
      );
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return { geometry: geo };
  }, []);

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouse.x * 0.07,  // reduced mouse reactivity
      0.015
    );
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={geometry}>
        <lineBasicMaterial color="#1d4ed8" transparent opacity={0.04} />
      </lineSegments>
    </group>
  );
}

export default function NeuralOrb() {
  return (
    <group>
      <OrbCore />
      <OrbitRing radius={2.1} speed={0.3}  color="#3b82f6" opacity={0.3} />
      <OrbitRing radius={2.7} speed={-0.18} color="#7c3aed" opacity={0.2} />
      <OrbitRing radius={3.3} speed={0.12}  color="#0891b2" opacity={0.15} />
      <NeuralLines />

      {/* Softer ambient lighting — less visual competition */}
      <pointLight color="#1d4ed8" intensity={1.5} distance={7} position={[2, 2, 2]} />
      <pointLight color="#6d28d9" intensity={1.0} distance={7} position={[-2, -2, -2]} />
      <pointLight color="#0891b2" intensity={0.8} distance={5} position={[0, 3, -1]} />
      <ambientLight intensity={0.08} />
    </group>
  );
}
