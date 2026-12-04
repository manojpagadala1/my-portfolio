import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: target.x, y: target.y };
    const glow = { x: target.x, y: target.y };
    let rafId = 0;

    const handleMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x - 4}px, ${target.y - 4}px, 0)`;
      }

      const interactive = e.target?.closest?.(
        'a, button, input, textarea, select, [role="button"], .cursor-interactive'
      );
      setHoveringInteractive(Boolean(interactive));
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    const animate = () => {
      ring.x += (target.x - ring.x) * 0.18;
      ring.y += (target.y - ring.y) * 0.18;
      glow.x += (target.x - glow.x) * 0.1;
      glow.y += (target.y - glow.y) * 0.1;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x - 20}px, ${ring.y - 20}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glow.x - 190}px, ${glow.y - 190}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 hidden lg:block">
      {/* Soft ambient radial spotlight */}
      <div
        ref={glowRef}
        className="h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(0,245,160,0.09)_0%,rgba(0,217,245,0.045)_38%,transparent_70%)]"
      />

      {/* Smooth trailing cyber ring */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 h-10 w-10 rounded-full border transition-[width,height,border-color,background-color,box-shadow,opacity] duration-200 ${
          hoveringInteractive
            ? 'scale-150 border-emeraldNeon bg-emeraldNeon/10 shadow-[0_0_24px_rgba(0,245,160,0.5)]'
            : 'border-cyanNeon/60 bg-cyanNeon/[0.03] shadow-[0_0_14px_rgba(0,217,245,0.28)]'
        } ${pressed ? 'scale-90' : ''}`}
      />

      {/* Precision center neon dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-2 w-2 rounded-full transition-transform duration-100 ${
          hoveringInteractive
            ? 'scale-150 bg-emeraldNeon shadow-[0_0_12px_#00f5a0]'
            : 'bg-cyanNeon shadow-[0_0_10px_#00d9f5]'
        }`}
      />
    </div>
  );
}
