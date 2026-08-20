import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface ServicePreviewProps {
  type: 'strategy' | 'uxui' | 'webdesign' | 'development' | 'ecommerce' | 'product' | 'webgl' | 'motion' | 'design' | 'experimental';
}

const Floating3DMesh: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.4;
      meshRef.current.rotation.y = t * 0.6;
    }
  });

  return (
    <mesh ref={meshRef} scale={1.4}>
      <icosahedronGeometry args={[1, 3]} />
      <MeshDistortMaterial
        color="#2457FF"
        distort={0.4}
        speed={2.5}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  );
};

export const ServicePreviewCanvas: React.FC<ServicePreviewProps> = ({ type }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // 2D Canvas generative visualization for non-3D types
  useEffect(() => {
    if (type === 'webgl') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 300);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 200);

    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      if (type === 'motion' || type === 'uxui') {
        // Wave simulation
        ctx.strokeStyle = '#2457FF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x < width; x += 5) {
          const y = height / 2 + Math.sin(x * 0.02 + frame * 0.05) * 30 * Math.sin(frame * 0.02);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = 0; x < width; x += 5) {
          const y = height / 2 + Math.cos(x * 0.03 - frame * 0.04) * 20;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else if (type === 'strategy' || type === 'webdesign' || type === 'design') {
        // Grid nodes & connections
        const cols = 6;
        const rows = 4;
        const colGap = width / (cols + 1);
        const rowGap = height / (rows + 1);

        for (let i = 1; i <= cols; i++) {
          for (let j = 1; j <= rows; j++) {
            const x = i * colGap + Math.sin(frame * 0.03 + i * j) * 8;
            const y = j * rowGap + Math.cos(frame * 0.03 + i * j) * 8;

            ctx.fillStyle = (i + j) % 2 === 0 ? '#2457FF' : 'rgba(255, 255, 255, 0.4)';
            ctx.beginPath();
            ctx.arc(x, y, (i + j) % 2 === 0 ? 3.5 : 2, 0, Math.PI * 2);
            ctx.fill();

            if (i < cols) {
              ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo((i + 1) * colGap, j * rowGap);
              ctx.stroke();
            }
          }
        }
      } else if (type === 'ecommerce' || type === 'product') {
        // Concentric geometric radar pulses
        const centerX = width / 2;
        const centerY = height / 2;
        const maxRadius = Math.min(width, height) * 0.4;

        for (let r = 10; r <= maxRadius; r += 20) {
          const alpha = Math.max(0, 1 - r / maxRadius);
          const pulse = (frame * 0.8 + r) % maxRadius;

          ctx.strokeStyle = `rgba(36, 87, 255, ${alpha * 0.5})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(centerX, centerY, pulse, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else {
        // Development / Terminal code matrix lines
        ctx.fillStyle = 'rgba(36, 87, 255, 0.8)';
        ctx.font = '10px JetBrains Mono, monospace';
        for (let line = 0; line < 5; line++) {
          const y = 35 + line * 22;
          const text = `<Component id="${line}" status="60fps" buffer="${Math.sin(frame * 0.05 + line).toFixed(2)}" />`;
          ctx.fillText(text, 20, y);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [type]);

  if (type === 'webgl') {
    return (
      <div style={{ width: '100%', height: '100%' }}>
        <Canvas camera={{ position: [0, 0, 3], fov: 45 }}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} color="#2457FF" />
          <pointLight position={[-5, -5, -5]} intensity={0.8} color="#FFFFFF" />
          <Floating3DMesh />
        </Canvas>
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
      }}
    />
  );
};
