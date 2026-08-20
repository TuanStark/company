import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const SculptureMesh: React.FC = () => {
  const outerRef = useRef<THREE.Mesh>(null!);
  const innerRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const mouseX = state.pointer.x * 0.5;
    const mouseY = state.pointer.y * 0.5;

    if (outerRef.current) {
      outerRef.current.rotation.x = t * 0.15 + mouseY * 0.3;
      outerRef.current.rotation.y = t * 0.2 + mouseX * 0.3;
    }

    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.25 - mouseY * 0.4;
      innerRef.current.rotation.z = t * 0.3 + mouseX * 0.4;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.3) * 0.2;
      ringRef.current.rotation.y = t * 0.1;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Outer Liquid Chrome Distorting Sculpture */}
      <mesh ref={outerRef} scale={1.55}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial
          color="#E8E8E4"
          roughness={0.12}
          metalness={0.92}
          distort={0.42}
          speed={2.2}
          reflectivity={0.95}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Inner Kinetic Quantum Core */}
      <mesh ref={innerRef} scale={0.72}>
        <octahedronGeometry args={[1, 2]} />
        <meshPhysicalMaterial
          color="#2457FF"
          emissive="#2457FF"
          emissiveIntensity={0.6}
          roughness={0.1}
          metalness={0.8}
          wireframe={false}
          transparent={true}
          opacity={0.88}
        />
      </mesh>

      {/* Orbiting Fine Precision Ring */}
      <mesh ref={ringRef} scale={2.2}>
        <torusGeometry args={[1, 0.012, 16, 100]} />
        <meshStandardMaterial
          color="#2457FF"
          metalness={0.9}
          roughness={0.1}
          emissive="#2457FF"
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
};

export const HeroObject: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        zIndex: 1,
        pointerEvents: 'auto',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[10, 10, 10]} intensity={2.2} color="#FFFFFF" />
        <directionalLight position={[-10, -5, -5]} intensity={1.8} color="#2457FF" />
        <pointLight position={[0, 3, 2]} intensity={1.5} color="#6C7CFF" />
        <pointLight position={[0, -3, -2]} intensity={1.2} color="#F3F3EF" />

        <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.8}>
          <SculptureMesh />
        </Float>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.6}
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 1.6}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  );
};
