import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Torus } from '@react-three/drei';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaPython, FaBrain } from 'react-icons/fa';
import { SiTypescript, SiNextdotjs } from 'react-icons/si';
import * as THREE from 'three';

const HERO_TECH_NODES = [
  { name: 'React', icon: FaReact, color: '#38BDF8', angle: 0 },
  { name: 'TypeScript', icon: SiTypescript, color: '#60A5FA', angle: 60 },
  { name: 'Node.js', icon: FaNodeJs, color: '#4ADE80', angle: 120 },
  { name: 'Python', icon: FaPython, color: '#FFAD66', angle: 180 },
  { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF', angle: 240 },
  { name: 'AI / ML', icon: FaBrain, color: '#C084FC', angle: 300 },
];

function OuterOrbitalRings({ prefersReducedMotion, isHovered }) {
  const groupRef = useRef();
  const goldRingRef = useRef();
  const purpleRingRef = useRef();
  const chromeRingRef = useRef();
  const halo1Ref = useRef();
  const halo2Ref = useRef();

  useFrame((state, delta) => {
    if (prefersReducedMotion) return;

    const mult = isHovered ? 1.45 : 1.0;

    if (goldRingRef.current) {
      goldRingRef.current.rotation.x += delta * 0.34 * mult;
      goldRingRef.current.rotation.y += delta * 0.24 * mult;
    }
    if (purpleRingRef.current) {
      purpleRingRef.current.rotation.y -= delta * 0.4 * mult;
      purpleRingRef.current.rotation.z += delta * 0.2 * mult;
    }
    if (chromeRingRef.current) {
      chromeRingRef.current.rotation.x -= delta * 0.25 * mult;
      chromeRingRef.current.rotation.z -= delta * 0.32 * mult;
    }
    if (halo1Ref.current) {
      halo1Ref.current.rotation.z += delta * 0.52 * mult;
    }
    if (halo2Ref.current) {
      halo2Ref.current.rotation.z -= delta * 0.42 * mult;
    }

    if (groupRef.current) {
      const targetX = state.pointer.x * 0.38;
      const targetY = state.pointer.y * 0.3;
      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetX, 3.5, delta);
      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, -targetY, 3.5, delta);
    }
  });

  return (
    <Float
      speed={prefersReducedMotion ? 0 : 1.7}
      rotationIntensity={prefersReducedMotion ? 0 : 0.22}
      floatIntensity={prefersReducedMotion ? 0 : 0.5}
    >
      <group ref={groupRef} scale={0.86}>
        {/* OUTER RING 1: Brushed Gold-Orange Metallic Ring */}
        <Torus ref={goldRingRef} args={[1.64, 0.14, 48, 128]} rotation={[0.45, 0.55, 0.15]}>
          <meshStandardMaterial
            color="#F59E56"
            metalness={0.92}
            roughness={0.14}
            emissive="#FF8A3D"
            emissiveIntensity={0.3}
          />
        </Torus>

        {/* OUTER RING 2: Iridescent Royal Purple Metallic Ring */}
        <Torus ref={purpleRingRef} args={[1.56, 0.13, 48, 128]} rotation={[-0.65, 0.85, -0.35]}>
          <meshStandardMaterial
            color="#9D6BFF"
            metalness={0.94}
            roughness={0.12}
            emissive="#8B45F7"
            emissiveIntensity={0.36}
          />
        </Torus>

        {/* OUTER RING 3: Satin Lavender-Chrome Ring */}
        <Torus ref={chromeRingRef} args={[1.48, 0.095, 40, 110]} rotation={[1.15, -0.45, 0.7]}>
          <meshStandardMaterial
            color="#E9DCFF"
            metalness={0.95}
            roughness={0.11}
            emissive="#7C3AED"
            emissiveIntensity={0.22}
          />
        </Torus>

        {/* THIN ORBITAL HALO 1 + Glowing Satellites */}
        <group rotation={[1.25, 0.3, 0]}>
          <mesh>
            <torusGeometry args={[2.16, 0.014, 16, 128]} />
            <meshBasicMaterial color="#E9DCFF" transparent opacity={0.48} />
          </mesh>
          <group ref={halo1Ref}>
            <mesh position={[2.16, 0, 0]}>
              <sphereGeometry args={[0.08, 24, 24]} />
              <meshStandardMaterial color="#FFAD66" emissive="#FF8A3D" emissiveIntensity={1.2} />
            </mesh>
            <mesh position={[-2.16, 0, 0]}>
              <sphereGeometry args={[0.06, 20, 20]} />
              <meshStandardMaterial color="#A855F7" emissive="#A855F7" emissiveIntensity={1.1} />
            </mesh>
          </group>
        </group>

        {/* THIN ORBITAL HALO 2 + Glowing Satellite */}
        <group rotation={[-1.05, -0.4, 0.5]}>
          <mesh>
            <torusGeometry args={[1.94, 0.011, 16, 120]} />
            <meshBasicMaterial color="#FFAD66" transparent opacity={0.38} />
          </mesh>
          <group ref={halo2Ref}>
            <mesh position={[0, 1.94, 0]}>
              <sphereGeometry args={[0.068, 24, 24]} />
              <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.1} />
            </mesh>
          </group>
        </group>
      </group>
    </Float>
  );
}

export default function HeroOrbital3D({ className = '' }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredTech, setHoveredTech] = useState(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    return () => {
      window.removeEventListener('resize', checkMobile);
      mq.removeEventListener('change', onChange);
    };
  }, []);

  return (
    <div
      className={`w-full h-full relative flex items-center justify-center ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-hidden="true"
    >
      {/* Pulsing Ambient Glow */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [0.95, 1.08, 0.95], opacity: [0.45, 0.72, 0.45] }
        }
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-[#8B45F7]/35 via-[#A855F7]/20 to-[#FF8A3D]/30 blur-3xl pointer-events-none"
      />

      {/* INNER LAYER: Nano Banana 3D AI Quantum Core (Rotates & pulses independently) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { rotate: -360, scale: [0.96, 1.04, 0.96] }
        }
        transition={{
          rotate: { duration: 18, repeat: Infinity, ease: 'linear' },
          scale: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute z-10 w-32 h-32 sm:w-40 sm:h-40 lg:w-44 lg:h-44 flex items-center justify-center pointer-events-none"
      >
        <img
          src={process.env.PUBLIC_URL + '/hero-quantum-core.jpg'}
          alt=""
          className="w-full h-full object-contain mix-blend-screen brightness-110 contrast-125 drop-shadow-[0_0_28px_rgba(139,69,247,0.65)]"
          style={{
            maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 38%, rgba(0,0,0,0) 64%)',
            WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 38%, rgba(0,0,0,0) 64%)',
          }}
          loading="eager"
        />
      </motion.div>

      {/* MIDDLE LAYER: Independent 3D Interlocking Metallic Rings */}
      <div className="relative z-20 w-full h-full pointer-events-none">
        <Suspense fallback={null}>
          <Canvas
            camera={{ position: [0, 0, 7.6], fov: 44 }}
            dpr={isMobile ? [1, 1.25] : [1, 1.8]}
            gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
            style={{ background: 'transparent' }}
          >
            <ambientLight intensity={0.95} />
            <directionalLight position={[5, 5, 5]} intensity={2.6} color="#FFAD66" />
            <directionalLight position={[-5, -3, 4]} intensity={2.4} color="#A855F7" />
            <pointLight position={[0, -2, 3]} intensity={2.2} color="#FF8A3D" />
            <pointLight position={[0, 2, 3]} intensity={1.8} color="#E9DCFF" />
            <OuterOrbitalRings prefersReducedMotion={prefersReducedMotion} isHovered={isHovered} />
          </Canvas>
        </Suspense>
      </div>

      {/* OUTER TECH PERSPECTIVE LAYER: Rotating Tech Nodes Ring */}
      <div
        style={{ animationPlayState: hoveredTech ? 'paused' : 'running' }}
        className={`absolute z-30 w-[264px] h-[264px] sm:w-[330px] sm:h-[330px] rounded-full border border-dashed border-[#E9DCFF]/20 [--hero-r:132px] sm:[--hero-r:165px] pointer-events-none ${
          prefersReducedMotion ? '' : 'animate-orbit-cw [animation-duration:30s]'
        }`}
      >
        {HERO_TECH_NODES.map((node) => {
          const Icon = node.icon;
          return (
            <div
              key={node.name}
              className="absolute top-1/2 left-1/2 -ml-[18px] -mt-[18px] sm:-ml-5 sm:-mt-5 pointer-events-auto"
              style={{
                transform: `rotate(${node.angle}deg) translateX(var(--hero-r)) rotate(-${node.angle}deg)`,
              }}
            >
              <button
                type="button"
                onMouseEnter={() => setHoveredTech(node.name)}
                onMouseLeave={() => setHoveredTech(null)}
                onFocus={() => setHoveredTech(node.name)}
                onBlur={() => setHoveredTech(null)}
                style={{ animationPlayState: hoveredTech ? 'paused' : 'running' }}
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#171426]/90 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-card-dark hover:border-[#FF8A3D]/80 hover:brightness-125 transition-all ${
                  prefersReducedMotion ? '' : 'animate-orbit-ccw [animation-duration:30s]'
                }`}
                aria-label={node.name}
              >
                <Icon className="text-base sm:text-lg" style={{ color: node.color }} />
              </button>
            </div>
          );
        })}
      </div>

      {/* Active Tech Tooltip */}
      {hoveredTech && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-40 px-3 py-1 rounded-full bg-[#171426]/95 border border-[#8B45F7]/70 text-xs font-medium text-[#E9DCFF] shadow-lg">
          {hoveredTech}
        </div>
      )}
    </div>
  );
}
