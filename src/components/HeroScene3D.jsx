import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function CoreCyberOrb({ isMobile }) {
  const groupRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerCoreRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Smooth parallax toward mouse pointer
      const targetX = state.pointer.y * 0.28;
      const targetY = state.pointer.x * 0.42;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.04
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY + t * 0.14,
        0.04
      );
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.25;
      outerRingRef.current.rotation.x = Math.sin(t * 0.4) * 0.35;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.35;
      innerCoreRef.current.rotation.z += delta * 0.18;
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.9}>
      <group ref={groupRef} position={isMobile ? [0, 0.3, -1.5] : [2.1, 0.1, -0.5]} scale={isMobile ? 0.72 : 1}>
        {/* Inner glowing icosahedron */}
        <mesh ref={innerCoreRef}>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshStandardMaterial
            color="#064e3b"
            emissive="#00f5a0"
            emissiveIntensity={0.65}
            roughness={0.2}
            metalness={0.85}
            wireframe
          />
        </mesh>

        {/* Glassy translucent inner sphere */}
        <mesh>
          <sphereGeometry args={[0.85, 32, 32]} />
          <meshPhysicalMaterial
            color="#042f2e"
            emissive="#00d9f5"
            emissiveIntensity={0.25}
            roughness={0.12}
            metalness={0.2}
            transmission={0.55}
            transparent
            opacity={0.78}
          />
        </mesh>

        {/* Orbital torus ring 1 */}
        <mesh ref={outerRingRef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.65, 0.022, 16, 100]} />
          <meshStandardMaterial
            color="#00d9f5"
            emissive="#00d9f5"
            emissiveIntensity={1.2}
          />
        </mesh>

        {/* Orbital torus ring 2 */}
        <mesh rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
          <torusGeometry args={[1.95, 0.015, 16, 100]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#8b5cf6"
            emissiveIntensity={0.9}
          />
        </mesh>
      </group>
    </Float>
  );
}

function FloatingPolyhedrons({ isMobile }) {
  const items = useMemo(() => {
    const base = [
      { pos: [-3.4, 1.8, -2.5], scale: 0.28, color: '#00f5a0', speed: 1.4 },
      { pos: [-2.6, -1.7, -1.8], scale: 0.22, color: '#00d9f5', speed: 1.9 },
      { pos: [0.4, 2.3, -3.2], scale: 0.2, color: '#8b5cf6', speed: 1.2 },
      { pos: [3.8, -1.8, -2.4], scale: 0.26, color: '#00f5a0', speed: 1.7 },
    ];
    return isMobile ? base.slice(0, 2) : base;
  }, [isMobile]);

  return (
    <>
      {items.map((item, idx) => (
        <Float key={idx} speed={item.speed} rotationIntensity={1.2} floatIntensity={1.1}>
          <mesh position={item.pos} scale={item.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={item.color}
              emissive={item.color}
              emissiveIntensity={0.7}
              wireframe
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

export default function HeroScene3D({ isMobile = false }) {
  return (
    <Canvas
      dpr={[1, isMobile ? 1.25 : 1.75]}
      camera={{ position: [0, 0, 5.8], fov: 46 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="pointer-events-none"
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 5, 5]} intensity={1.3} color="#00f5a0" />
      <pointLight position={[-5, -3, 3]} intensity={1.2} color="#00d9f5" />
      <pointLight position={[2, 4, -2]} intensity={0.9} color="#8b5cf6" />

      <CoreCyberOrb isMobile={isMobile} />
      <FloatingPolyhedrons isMobile={isMobile} />

      <Sparkles
        count={isMobile ? 45 : 95}
        scale={[11, 7, 6]}
        size={isMobile ? 1.5 : 2}
        speed={0.35}
        opacity={0.55}
        color="#00f5a0"
      />
    </Canvas>
  );
}
