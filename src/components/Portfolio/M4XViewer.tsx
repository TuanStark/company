import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

interface CarModelProps {
  color: string;
  wireframe: boolean;
}

const CarModel: React.FC<CarModelProps> = ({ color, wireframe }) => {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 1.5) * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      {/* Aerodynamic Body Chassis */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.42, 1.6]} />
        <meshStandardMaterial
          color={color}
          roughness={wireframe ? 1 : 0.15}
          metalness={wireframe ? 0 : 0.9}
          wireframe={wireframe}
        />
      </mesh>

      {/* Cockpit Canopy / Windshield */}
      <mesh position={[-0.2, 0.78, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.38, 1.3]} />
        <meshStandardMaterial
          color="#111111"
          roughness={0.05}
          metalness={0.95}
          wireframe={wireframe}
          transparent={!wireframe}
          opacity={wireframe ? 1 : 0.85}
        />
      </mesh>

      {/* Front Nose & Splitter */}
      <mesh position={[1.7, 0.3, 0]} castShadow>
        <boxGeometry args={[0.5, 0.15, 1.55]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.3} metalness={0.8} wireframe={wireframe} />
      </mesh>

      {/* Rear Diffuser & Wing */}
      <mesh position={[-1.7, 0.8, 0]} castShadow>
        <boxGeometry args={[0.4, 0.05, 1.7]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.8} wireframe={wireframe} />
      </mesh>
      {/* Wing struts */}
      <mesh position={[-1.6, 0.6, 0.5]}>
        <boxGeometry args={[0.06, 0.4, 0.04]} />
        <meshStandardMaterial color="#111111" wireframe={wireframe} />
      </mesh>
      <mesh position={[-1.6, 0.6, -0.5]}>
        <boxGeometry args={[0.06, 0.4, 0.04]} />
        <meshStandardMaterial color="#111111" wireframe={wireframe} />
      </mesh>

      {/* Wheels */}
      {[
        [1.1, 0.28, 0.85],
        [1.1, 0.28, -0.85],
        [-1.1, 0.28, 0.85],
        [-1.1, 0.28, -0.85],
      ].map((pos, i) => (
        <group key={i} position={pos as [number, number, number]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.32, 0.32, 0.24, 24]} />
            <meshStandardMaterial color="#171717" roughness={0.6} wireframe={wireframe} />
          </mesh>
          {/* Wheel Rim */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.25, 12]} />
            <meshStandardMaterial
              color={wireframe ? '#2457FF' : '#EAEAE7'}
              metalness={0.9}
              roughness={0.2}
              wireframe={wireframe}
            />
          </mesh>
        </group>
      ))}

      {/* Headlights */}
      <mesh position={[1.72, 0.45, 0.5]}>
        <boxGeometry args={[0.05, 0.08, 0.3]} />
        <meshBasicMaterial color="#6C7CFF" />
      </mesh>
      <mesh position={[1.72, 0.45, -0.5]}>
        <boxGeometry args={[0.05, 0.08, 0.3]} />
        <meshBasicMaterial color="#6C7CFF" />
      </mesh>

      {/* Rear Light Bar */}
      <mesh position={[-1.72, 0.45, 0]}>
        <boxGeometry args={[0.05, 0.06, 1.4]} />
        <meshBasicMaterial color="#FF2A4B" />
      </mesh>
    </group>
  );
};

export const M4XViewer: React.FC = () => {
  const [paintColor, setPaintColor] = useState('#2457FF');
  const [wireframe, setWireframe] = useState(false);

  const colors = [
    { label: 'Xanh Hyperion', value: '#2457FF' },
    { label: 'Đen Graphite', value: '#1C1C1C' },
    { label: 'Bạc Kim Loại', value: '#D2D2CC' },
    { label: 'Cam Solar', value: '#FF5E00' },
  ];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: '#0F0F11',
        borderRadius: '16px',
        overflow: 'hidden',
      }}
    >
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [4, 2, 4], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true }}
      >
        <color attach="background" args={['#0E0E10']} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[6, 10, 6]} intensity={2} castShadow />
        <directionalLight position={[-5, 4, -4]} intensity={1} color="#2457FF" />
        <pointLight position={[0, 4, 0]} intensity={1.5} color="#ffffff" />

        <CarModel color={paintColor} wireframe={wireframe} />

        <ContactShadows
          position={[0, -0.22, 0]}
          opacity={0.7}
          scale={8}
          blur={1.8}
          far={3}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!wireframe}
          autoRotateSpeed={0.8}
          maxPolarAngle={Math.PI / 2.1}
          minPolarAngle={Math.PI / 3.5}
        />
      </Canvas>

      {/* Interactive Controls Overlay */}
      <div
        style={{
          position: 'absolute',
          top: '16px',
          left: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          zIndex: 10,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.1em',
            color: '#999999',
            textTransform: 'uppercase',
          }}
        >
          BẢNG CẤU HÌNH 3D // MÀU SƠN
        </span>
        <div style={{ display: 'flex', gap: '6px' }}>
          {colors.map((c) => (
            <button
              key={c.value}
              onClick={() => setPaintColor(c.value)}
              title={c.label}
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                backgroundColor: c.value,
                border: paintColor === c.value ? '2px solid #ffffff' : '1px solid rgba(255, 255, 255, 0.3)',
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
              }}
              className="interactive"
              data-cursor="CHỌN MÀU"
            />
          ))}
        </div>
      </div>

      {/* Wireframe switch */}
      <div
        style={{
          position: 'absolute',
          bottom: '16px',
          right: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          zIndex: 10,
        }}
      >
        <button
          onClick={() => setWireframe(!wireframe)}
          style={{
            background: wireframe ? '#2457FF' : 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            color: '#ffffff',
            padding: '6px 14px',
            borderRadius: '100px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.06em',
            cursor: 'pointer',
            backdropFilter: 'blur(8px)',
            transition: 'all 0.2s ease',
          }}
          className="interactive"
          data-cursor="CHẾ ĐỘ 3D"
        >
          {wireframe ? 'BỀ MẶT: SHADED' : 'BỀ MẶT: WIREFRAME'}
        </button>
      </div>
    </div>
  );
};
