import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Props {
  isGodMode: boolean;
  isNightVision: boolean;
  isMatrixRain: boolean;
  isRainWeather: boolean;
  isSpeedLines: boolean;
}

export const GtaVfxCanvas: React.FC<Props> = ({
  isGodMode,
  isNightVision,
  isMatrixRain,
  isRainWeather,
  isSpeedLines
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // 3D Three.js WebGL Scene Setup
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050508, 0.015);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 5, 25);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // 1. 3D Perspective Cyber Grid
    const gridHelper = new THREE.GridHelper(200, 50, 0xf7ea00, 0x1e293b);
    gridHelper.position.y = -10;
    scene.add(gridHelper);

    // 2. Floating 3D Cyber Nodes
    const shapesGroup = new THREE.Group();
    const geometries = [
      new THREE.IcosahedronGeometry(1.2, 0),
      new THREE.OctahedronGeometry(1.4, 0),
      new THREE.BoxGeometry(1.5, 1.5, 1.5)
    ];

    const materials = [
      new THREE.MeshBasicMaterial({ color: 0xf7ea00, wireframe: true }),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true }),
      new THREE.MeshBasicMaterial({ color: 0x10b981, wireframe: true })
    ];

    const floatingMeshes: { mesh: THREE.Mesh; rotSpeed: { x: number; y: number }; floatSpeed: number; initialY: number }[] = [];

    for (let i = 0; i < 25; i++) {
      const geo = geometries[i % geometries.length];
      const mat = materials[i % materials.length];
      const mesh = new THREE.Mesh(geo, mat);

      mesh.position.set(
        (Math.random() - 0.5) * 80,
        Math.random() * 25 - 5,
        (Math.random() - 0.5) * 60 - 10
      );

      const rotSpeed = {
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.02
      };

      shapesGroup.add(mesh);
      floatingMeshes.push({
        mesh,
        rotSpeed,
        floatSpeed: Math.random() * 0.02 + 0.005,
        initialY: mesh.position.y
      });
    }

    scene.add(shapesGroup);

    // 3. 3D Starfield Particles
    const particleCount = 400;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 120;
      particlePositions[i + 1] = (Math.random() - 0.5) * 80;
      particlePositions[i + 2] = (Math.random() - 0.5) * 100;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xf7ea00,
      size: 0.25,
      transparent: true,
      opacity: 0.6
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse movement interactive camera tilt
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 4;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 4;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Smooth Camera Inertia
      camera.position.x += (mouseX - camera.position.x) * 0.03;
      camera.position.y += (-mouseY + 5 - camera.position.y) * 0.03;
      camera.lookAt(0, 2, 0);

      // Rotate grid slightly
      gridHelper.position.z = (elapsedTime * 2) % 4;

      // Animate floating 3D shapes
      floatingMeshes.forEach(item => {
        item.mesh.rotation.x += item.rotSpeed.x;
        item.mesh.rotation.y += item.rotSpeed.y;
        item.mesh.position.y = item.initialY + Math.sin(elapsedTime * 2 + item.initialY) * 1.2;
      });

      // Rotate particle field
      particles.rotation.y = elapsedTime * 0.02;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // 2D Overlay Effects Canvas (Matrix Rain, Rain, Speed Lines)
  useEffect(() => {
    const canvas = overlayCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const columns = Math.floor(width / 20);
    const drops: number[] = Array(columns).fill(1);
    const matrixChars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZPreethamReactNodeGeminiCyber";

    const rainDrops = Array.from({ length: 120 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      length: Math.random() * 20 + 10,
      speed: Math.random() * 10 + 15
    }));

    const speedLines = Array.from({ length: 50 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      length: Math.random() * 100 + 50,
      speed: Math.random() * 20 + 20
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (isMatrixRain) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = '#0f0';
        ctx.font = '14px monospace';

        for (let i = 0; i < drops.length; i++) {
          const text = matrixChars[Math.floor(Math.random() * matrixChars.length)];
          ctx.fillText(text, i * 20, drops[i] * 20);
          if (drops[i] * 20 > height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      }

      if (isRainWeather) {
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        rainDrops.forEach(drop => {
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x - 2, drop.y + drop.length);
          drop.y += drop.speed;
          if (drop.y > height) {
            drop.y = -20;
            drop.x = Math.random() * width;
          }
        });
        ctx.stroke();
      }

      if (isSpeedLines) {
        ctx.strokeStyle = 'rgba(247, 234, 0, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        speedLines.forEach(line => {
          ctx.moveTo(line.x, line.y);
          ctx.lineTo(line.x + line.length, line.y);
          line.x += line.speed;
          if (line.x > width) {
            line.x = -line.length;
            line.y = Math.random() * height;
          }
        });
        ctx.stroke();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMatrixRain, isRainWeather, isSpeedLines]);

  return (
    <>
      {/* 3D WebGL Three.js Background Container */}
      <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 opacity-70" />

      {/* 2D Overlay FX Canvas */}
      <canvas ref={overlayCanvasRef} className="fixed inset-0 pointer-events-none z-10" />

      {/* GOD MODE RAINBOW AURA SHIELD */}
      {isGodMode && (
        <div className="fixed inset-0 pointer-events-none z-20 border-[12px] border-[#f7ea00] animate-pulse shadow-[inset_0_0_80px_rgba(247,234,0,0.5)]" />
      )}

      {/* TACTICAL NIGHT VISION FILTER */}
      {isNightVision && (
        <div className="fixed inset-0 pointer-events-none z-20 bg-emerald-500/15 mix-blend-screen border-[8px] border-emerald-500/40 shadow-[inset_0_0_100px_rgba(16,185,129,0.8)]" />
      )}
    </>
  );
};
