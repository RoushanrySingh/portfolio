import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

// A soft light that trails the mouse. Fine pointers only; moved with transform in one rAF loop.
export function CursorGlow() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    let tx = -300; let ty = -300; let x = tx; let y = ty; let raf = 0; let on = false;
    const loop = () => {
      x += (tx - x) * 0.14; y += (ty - y) * 0.14;
      el.style.transform = `translate3d(${x - 160}px, ${y - 160}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!on) { on = true; x = tx; y = ty; el.style.opacity = 1; }
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const leave = () => { on = false; el.style.opacity = 0; };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return <div ref={ref} aria-hidden="true" className="cursor-glow" />;
}
