import React, { useEffect, useRef } from 'react';

/**
 * Full-page continuous animated background combining:
 * 1) Smoothly drifting neon aurora blobs (CSS GPU-accelerated)
 * 2) Interactive 60fps Canvas 2D cyber-particle constellation reacting gently to pointer & scroll
 */
export default function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const isMobile = width < 768;
    const particleCount = isMobile ? 28 : 60;

    const pointer = { x: width * 0.5, y: height * 0.5, active: false };
    const palette = ['rgba(0, 245, 160,', 'rgba(0, 217, 245,', 'rgba(139, 92, 246,'];

    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      radius: Math.random() * 1.8 + 0.9,
      color: palette[i % palette.length],
      alpha: Math.random() * 0.45 + 0.2,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onMouseLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    const maxDist = isMobile ? 105 : 140;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Gentle pointer attraction/repulsion glow
        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160 && dist > 1) {
            p.x -= (dx / dist) * 0.25;
            p.y -= (dy / dist) * 0.25;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${p.alpha})`;
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(0, 245, 160, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Slowly drifting neon aurora blobs */}
      <div className="aurora-orb-1 absolute -left-40 top-[-10%] h-[520px] w-[520px] rounded-full bg-emeraldNeon/[0.08] blur-[140px]" />
      <div className="aurora-orb-2 absolute -right-40 top-[28%] h-[540px] w-[540px] rounded-full bg-cyanNeon/[0.08] blur-[150px]" />
      <div className="aurora-orb-3 absolute bottom-[-12%] left-[25%] h-[480px] w-[480px] rounded-full bg-violetNeon/[0.08] blur-[140px]" />

      {/* Subtle cyber grid */}
      <div className="cyber-grid absolute inset-0 opacity-45" />

      {/* Interactive particle network */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
