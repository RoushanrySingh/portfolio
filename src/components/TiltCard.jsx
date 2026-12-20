import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

// Metallic card with a pointer-following sheen and a slight 3D tilt. Uses motion values, so no re-renders.
export function TiltCard({ children, className = '', max = 5 }) {
  const reduced = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 160, damping: 18 });
  const rotateY = useSpring(ry, { stiffness: 160, damping: 18 });

  const onMove = (e) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    rx.set((0.5 - y) * max);
    ry.set((x - 0.5) * max);
    e.currentTarget.style.setProperty('--mx', `${x * 100}%`);
    e.currentTarget.style.setProperty('--my', `${y * 100}%`);
  };
  const onLeave = () => { rx.set(0); ry.set(0); };

  return (
    <motion.div className={`card sheen ${className}`} style={{ rotateX, rotateY, transformPerspective: 900 }} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </motion.div>
  );
}
