import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

// Layered background: soft light pools and a technical grid that drift at different speeds.
export function Backdrop() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const gridY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -140]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 260]);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div className="glow glow-a" style={{ y: glowY }} />
      <motion.div className="glow glow-b" style={{ y: gridY }} />
      <motion.div className="grid-layer" style={{ y: gridY }} />
    </div>
  );
}
