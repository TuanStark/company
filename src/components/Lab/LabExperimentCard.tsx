import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { LabExperiment } from '../../data/labExperiments';
import { ArrowUpRight } from 'lucide-react';
import { sound } from '../../utils/sound';

interface LabExperimentCardProps {
  experiment: LabExperiment;
  onOpenSandbox: (exp: LabExperiment) => void;
}

// 3D Particles Simulation
const ParticlesScene: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null!);
  const count = 1200;

  const positions = React.useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const radius = 0.5 + Math.random() * 1.8;
      const x = Math.cos(theta) * radius;
      const y = (Math.random() - 0.5) * 1.2;
      const z = Math.sin(theta) * radius;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.3;
      pointsRef.current.rotation.z = Math.sin(t * 0.2) * 0.1;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#2457FF"
        transparent
        opacity={0.85}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// 3D Kinetic Wireframe Geometry
const KineticGeometryScene: React.FC = () => {
  const outerRef = useRef<THREE.Mesh>(null!);
  const innerRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.x = t * 0.5;
      outerRef.current.rotation.y = t * 0.4;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.6;
      innerRef.current.rotation.z = t * 0.7;
    }
  });

  return (
    <group scale={1.2}>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshBasicMaterial color="#111111" wireframe />
      </mesh>
      <mesh ref={innerRef}>
        <dodecahedronGeometry args={[0.7, 0]} />
        <meshBasicMaterial color="#2457FF" wireframe />
      </mesh>
    </group>
  );
};

export const LabExperimentCard: React.FC<LabExperimentCardProps> = ({ experiment, onOpenSandbox }) => {
  const canvas2DRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (experiment.type === 'particles' || experiment.type === 'geometry') return;

    const canvas = canvas2DRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const render = () => {
      time += 0.03;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (experiment.type === 'matrix') {
        ctx.fillStyle = 'rgba(17, 17, 17, 0.7)';
        ctx.font = '10px "JetBrains Mono"';
        const cols = 14;
        const rows = 9;
        const gapX = canvas.width / cols;
        const gapY = canvas.height / rows;

        for (let i = 0; i < cols; i++) {
          for (let j = 0; j < rows; j++) {
            const x = i * gapX + 10;
            const y = j * gapY + 16;
            const dist = Math.hypot(x - mouseRef.current.x, y - mouseRef.current.y);
            const offset = dist < 60 ? (60 - dist) * 0.4 : 0;
            
            ctx.fillStyle = dist < 60 ? '#2457FF' : 'rgba(17, 17, 17, 0.4)';
            const char = String.fromCharCode(65 + ((i * rows + j + Math.floor(time * 2)) % 26));
            ctx.fillText(char, x + offset, y - offset);
          }
        }
      } else if (experiment.type === 'chrome') {
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 8; i++) {
          ctx.strokeStyle = i % 2 === 0 ? '#2457FF' : 'rgba(17, 17, 17, 0.6)';
          ctx.beginPath();
          for (let x = 0; x < canvas.width; x += 6) {
            const y = canvas.height / 2 + Math.sin(x * 0.03 + time * 1.5 + i * 0.4) * (20 + i * 4);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [experiment.type]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onClick={() => {
        sound.playClick();
        onOpenSandbox(experiment);
      }}
      className="interactive"
      data-cursor="THỰC NGHIỆM"
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '20px',
        border: '1px solid rgba(17, 17, 17, 0.08)',
        overflow: 'hidden',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.02)',
        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.3s ease',
      }}
      onMouseOver={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
        (e.currentTarget as HTMLElement).style.borderColor = '#2457FF';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 40px rgba(36, 87, 255, 0.08)';
      }}
      onMouseOut={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(17, 17, 17, 0.08)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.02)';
      }}
    >
      {/* Live Canvas Viewport */}
      <div
        style={{
          height: '220px',
          width: '100%',
          backgroundColor: '#F3F3EF',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {experiment.type === 'particles' ? (
          <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
            <ambientLight intensity={0.5} />
            <ParticlesScene />
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        ) : experiment.type === 'geometry' ? (
          <Canvas camera={{ position: [0, 0, 3.2], fov: 45 }}>
            <ambientLight intensity={0.8} />
            <KineticGeometryScene />
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        ) : (
          <canvas
            ref={canvas2DRef}
            width={340}
            height={220}
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        )}

        <div
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            padding: '4px 12px',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            borderRadius: '100px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            color: '#111111',
            fontWeight: 600,
            boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
          }}
        >
          {experiment.number} // {experiment.category}
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: '12px',
            right: '12px',
            padding: '4px 10px',
            backgroundColor: 'rgba(17, 17, 17, 0.8)',
            borderRadius: '100px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            color: '#F3F3EF',
          }}
        >
          {experiment.metrics}
        </div>
      </div>

      {/* Card Info */}
      <div
        style={{
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flex: 1,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem',
                fontWeight: 700,
                color: '#111111',
                lineHeight: 1.25,
              }}
            >
              {experiment.title}
            </h3>
            <ArrowUpRight size={18} color="#2457FF" />
          </div>

          <p style={{ color: '#666666', fontSize: '0.875rem', lineHeight: 1.55, marginBottom: '1.25rem' }}>
            {experiment.description}
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '6px',
            borderTop: '1px solid rgba(17, 17, 17, 0.06)',
            paddingTop: '0.75rem',
          }}
        >
          {experiment.tech.map((t) => (
            <span
              key={t}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                padding: '3px 8px',
                backgroundColor: '#F3F3EF',
                borderRadius: '6px',
                color: '#555555',
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
