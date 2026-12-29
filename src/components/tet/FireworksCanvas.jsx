import React, { useEffect, useRef } from 'react';

const FIREWORK_EVENT = 'tet-launch-fireworks';

export function launchFireworks({ x, y, bursts = 2 } = {}) {
  window.dispatchEvent(new CustomEvent(FIREWORK_EVENT, { detail: { x, y, bursts } }));
}

export default function FireworksCanvas({ reducedMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let rafId = null;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#D72638', '#FBBF24', '#F97316', '#22C55E', '#FB7185', '#FDE047'];

    const spawnBurst = (cx, cy) => {
      const count = 34;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 2.2 + Math.random() * 4.5;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          alpha: 1,
          decay: 0.015 + Math.random() * 0.014,
          radius: 2 + Math.random() * 2.5,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles = particles.filter((p) => p.alpha > 0.02);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.07; // soft gravity
        p.vx *= 0.985;
        p.alpha -= p.decay;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (particles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const handleLaunch = (ev) => {
      const { x, y, bursts = 2 } = ev.detail || {};
      for (let b = 0; b < bursts; b++) {
        setTimeout(() => {
          const cx = x ?? window.innerWidth * (0.2 + Math.random() * 0.6);
          const cy = y ?? window.innerHeight * (0.18 + Math.random() * 0.35);
          spawnBurst(cx, cy);
          if (!rafId) rafId = requestAnimationFrame(tick);
        }, b * 240);
      }
    };

    window.addEventListener(FIREWORK_EVENT, handleLaunch);
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener(FIREWORK_EVENT, handleLaunch);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="no-print fixed inset-0 pointer-events-none z-50"
      aria-hidden="true"
    />
  );
}
