import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Octahedron } from '@react-three/drei';

function PrismMesh({ prefersReducedMotion }) {
  const meshRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (prefersReducedMotion) return;
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.25;
      meshRef.current.rotation.x += delta * 0.1;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.18;
    }
  });

  return (
    <Float
      speed={prefersReducedMotion ? 0 : 1.8}
      rotationIntensity={prefersReducedMotion ? 0 : 0.4}
      floatIntensity={prefersReducedMotion ? 0 : 0.6}
    >
      <group scale={1.1}>
        <Octahedron ref={meshRef} args={[1.15, 0]}>
          <meshStandardMaterial
            color="#241B4B"
            metalness={0.85}
            roughness={0.22}
            emissive="#8B45F7"
            emissiveIntensity={0.28}
          />
        </Octahedron>
        <mesh scale={1.015}>
          <octahedronGeometry args={[1.15, 0]} />
          <meshBasicMaterial color="#A855F7" wireframe transparent opacity={0.45} />
        </mesh>
        <mesh ref={ringRef} rotation={[1.2, 0.4, 0]}>
          <torusGeometry args={[1.75, 0.015, 16, 100]} />
          <meshBasicMaterial color="#8B45F7" transparent opacity={0.45} />
        </mesh>
        <mesh position={[-1.4, 0.75, 0.2]}>
          <sphereGeometry args={[0.11, 20, 20]} />
          <meshStandardMaterial color="#FF8A3D" emissive="#FF8A3D" emissiveIntensity={0.7} />
        </mesh>
      </group>
    </Float>
  );
}

export default function AboutPrism3D({ className = '' }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <div className={`w-full h-full ${className}`} aria-hidden="true">
      <Suspense fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 4.4], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.8} />
          <directionalLight position={[4, 4, 4]} intensity={1.8} color="#A855F7" />
          <directionalLight position={[-4, -2, 3]} intensity={1.5} color="#FF8A3D" />
          <PrismMesh prefersReducedMotion={prefersReducedMotion} />
        </Canvas>
      </Suspense>
    </div>
  );
}
