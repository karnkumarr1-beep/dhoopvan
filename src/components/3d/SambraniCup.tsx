'use client';
import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function CupBody() {
  const meshRef = useRef<THREE.Mesh>(null);
  const smokeRefs = useRef<THREE.Mesh[]>([]);
  const glowRef = useRef<THREE.PointLight>(null);

  const cupShape = useMemo(() => {
    return new THREE.LatheGeometry(
      Array.from({ length: 16 }, (_, i) => {
        const t = i / 15;
        const x = Math.sin(t * Math.PI * 0.5) * 0.9;
        const y = t * 2.0;
        return new THREE.Vector2(x, y);
      }),
      32
    );
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) meshRef.current.rotation.y = t * 0.3;
    smokeRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      mesh.position.y = 2.0 + ((t * 0.3 + i * 0.5) % 2.0);
      mesh.position.x = Math.sin(t * 0.5 + i * 1.2) * 0.15;
      mesh.scale.x = 1 + mesh.position.y * 0.5;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.opacity = Math.max(0, 0.5 - mesh.position.y * 0.25);
    });
    if (glowRef.current) glowRef.current.intensity = 1.5 + Math.sin(t * 3) * 0.5;
  });

  return (
    <group position={[0, -1, 0]}>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.95, 0.5, 0.15, 32]} />
        <meshStandardMaterial color="#3D2010" roughness={0.8} metalness={0.2} />
      </mesh>
      <mesh ref={meshRef} geometry={cupShape} position={[0, 0.1, 0]}>
        <meshStandardMaterial color="#5C3822" roughness={0.7} metalness={0.1} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 2.0, 0]}>
        <torusGeometry args={[0.62, 0.05, 8, 32]} />
        <meshStandardMaterial color="#8B6040" roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh position={[0, 1.9, 0]}>
        <circleGeometry args={[0.6, 32]} />
        <meshStandardMaterial color="#2A1A0A" roughness={1} />
      </mesh>
      <mesh position={[0, 1.92, 0]}>
        <circleGeometry args={[0.15, 16]} />
        <meshStandardMaterial color="#FF6B00" emissive="#FF4400" emissiveIntensity={2} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={el => { if (el) smokeRefs.current[i] = el; }} position={[0, 2.0 + i * 0.5, 0]}>
          <sphereGeometry args={[0.08 + i * 0.04, 8, 8]} />
          <meshStandardMaterial color="#D4C9B0" transparent opacity={0.3} roughness={1} />
        </mesh>
      ))}
      <pointLight ref={glowRef} position={[0, 1.95, 0]} color="#FF6B00" intensity={2} distance={4} />
      <mesh position={[0, 0.6, 0]}>
        <torusGeometry args={[0.88, 0.02, 8, 32]} />
        <meshStandardMaterial color="#C9A84C" roughness={0.3} metalness={0.8} />
      </mesh>
      <mesh position={[0, 1.2, 0]}>
        <torusGeometry args={[0.78, 0.02, 8, 32]} />
        <meshStandardMaterial color="#C9A84C" roughness={0.3} metalness={0.8} />
      </mesh>
    </group>
  );
}

function ParticleField() {
  const particles = useMemo(() => Array.from({ length: 40 }, () => ({
    x: (Math.random() - 0.5) * 6,
    y: (Math.random() - 0.5) * 6,
    z: (Math.random() - 0.5) * 4,
    speed: Math.random() * 0.5 + 0.2,
    size: Math.random() * 0.02 + 0.01,
  })), []);

  const refs = useRef<THREE.Mesh[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      mesh.position.y = -3 + ((particles[i].y + 3 + t * particles[i].speed) % 6);
      mesh.position.x = particles[i].x + Math.sin(t * 0.3 + i) * 0.1;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.opacity = 0.3 + Math.sin(t + i) * 0.2;
    });
  });

  return (
    <group>
      {particles.map((p, i) => (
        <mesh key={i} ref={el => { if (el) refs.current[i] = el; }} position={[p.x, p.y, p.z]}>
          <sphereGeometry args={[p.size, 4, 4]} />
          <meshStandardMaterial color="#C9A84C" transparent opacity={0.3} emissive="#C9A84C" emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

export function SambraniCupScene({ interactive = true }: { interactive?: boolean }) {
  return (
    <Canvas camera={{ position: [0, 1, 5], fov: 45 }} gl={{ antialias: true, alpha: true }} style={{ background: 'transparent' }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#E2C56A" />
      <directionalLight position={[-5, 3, -3]} intensity={0.4} color="#8B5E3C" />
      <pointLight position={[0, 4, 2]} color="#FF9900" intensity={1} />
      <CupBody />
      <ParticleField />
      {interactive && (
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 1.8} />
      )}
    </Canvas>
  );
}
